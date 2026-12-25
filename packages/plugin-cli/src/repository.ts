import assert from 'node:assert/strict';
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, sign, verify } from 'node:crypto';
import { lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { createServer } from 'node:https';
import AdmZip from 'adm-zip';
import { assertAddonCategories, assertPluginManifest } from '@streamshare/plugin-sdk';

const maxIndex = 256 * 1024;
const maxZip = 6 * 1024 * 1024;
const token = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
const version = /^(0|[1-9]\d{0,8})(\.(0|[1-9]\d{0,8})){2}$/;
const hash = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
const label = (v: unknown) => typeof v === 'string' && v.trim() && v.length <= 120 && !/[\x00-\x1f\x7f-\x9f]/.test(v);

function read(file: string, limit: number) {
  const stat = lstatSync(file);
  assert(stat.isFile() && stat.size > 0 && stat.size <= limit, 'Expected a bounded regular file');
  return readFileSync(file);
}

function inspect(bytes: Buffer) {
  const zip = new AdmZip(bytes);
  const names = new Set<string>();
  let total = 0;
  for (const entry of zip.getEntries()) {
    const name = entry.entryName;
    total += entry.header.size;
    assert(total <= maxZip && names.size < 128 && !names.has(name), 'Invalid ZIP size or duplicate entry');
    assert(name.length <= 256 && name.replace(/\/$/, '').split('/').every(part =>
      part !== '.' && part !== '..' && /^[A-Za-z0-9._-]+$/.test(part)), 'Invalid ZIP path');
    names.add(name);
  }
  const manifest = zip.getEntry('manifest.json');
  assert(manifest && manifest.header.size <= 65536, 'Missing or oversized manifest');
  const data: unknown = JSON.parse(manifest.getData().toString('utf8'));
  assertPluginManifest(data);
  const {id, name, author, adult = false, version: release, main, icon} = data;
  assert(token.test(id) && label(name) && label(author) && version.test(release), 'Invalid repository metadata');
  const script = zip.getEntry(main);
  assert(main.endsWith('.js') && script && script.header.size > 0 && script.header.size <= 2 * 1024 * 1024,
    'Missing or oversized addon script');
  if (icon) assert(zip.getEntry(icon)?.header.size, 'Missing addon icon');
  return {id, name, author, adult, version: release, type: data.type};
}

type Entry = {file: string; platforms?: string[]; notes?: string; category?: string; categories?: string[]};
type Descriptor = {id: string; name: string; revision: number; expires: number; addons: Entry[]};

function catalog(folder: string, config: Descriptor) {
  const {id, name, revision, expires} = config;
  assert(typeof id === 'string' && token.test(id) && label(name), 'Invalid repository identity');
  assert(Number.isSafeInteger(revision) && revision > 0, 'Invalid revision');
  assert(Number.isSafeInteger(expires) && expires > Date.now() / 1000, 'Invalid or expired repository');
  assert(Array.isArray(config.addons) && config.addons.length <= 150, 'Invalid addon list');
  const ids = new Set<string>();
  const addons = config.addons.map(({file, platforms = ['tv'], notes = '', category, categories}: Entry) => {
    assertAddonCategories({category, categories});
    assert(typeof file === 'string' && token.test(file) && file.endsWith('.zip'), 'Invalid ZIP filename');
    assert(typeof notes === 'string' && notes.length <= 360, 'Invalid notes');
    assert(Array.isArray(platforms) && platforms.length && platforms.every(p => ['tv','mobile'].includes(p)),
      'Invalid platforms');
    const bytes = read(resolve(folder, file), maxZip);
    const {type, ...meta} = inspect(bytes);
    assert(!ids.has(meta.id), 'Duplicate addon id');
    ids.add(meta.id);
    assert(!platforms.includes('tv') || type === 'source' || type === 'automation', 'Unsupported TV addon');
    return {...meta, api: 1, platforms, file, size: bytes.length, sha256: hash(bytes), notes,
      ...(category === undefined ? {} : {category}), ...(categories === undefined ? {} : {categories})};
  });
  return {schema: 1, id, name, revision, expires, addons};
}

function signIndex(descriptor: string, privateKey: string) {
  const folder = dirname(resolve(descriptor));
  const key = createPrivateKey(read(privateKey, 8192));
  assert.equal(key.asymmetricKeyType, 'ed25519');
  const publicKey = Buffer.from(createPublicKey(key).export({format:'jwk'}).x!, 'base64url');
  const payload = Buffer.from(JSON.stringify(catalog(folder, JSON.parse(read(descriptor, maxIndex).toString()))));
  const envelope = JSON.stringify({key: publicKey.toString('base64'), payload: payload.toString('base64'),
    signature: sign(null, payload, key).toString('base64')}) + '\n';
  assert(Buffer.byteLength(envelope) <= maxIndex, 'Index too large');
  writeFileSync(resolve(folder, 'index.json'), envelope, {flag: 'wx'});
  console.log('SHA-256', hash(publicKey));
}

function verified(index: string, expected?: string) {
  const envelope = read(index, maxIndex);
  const wrapper = JSON.parse(envelope.toString());
  const key = Buffer.from(wrapper.key, 'base64');
  const payload = Buffer.from(wrapper.payload, 'base64');
  const signature = Buffer.from(wrapper.signature, 'base64');
  assert(key.length === 32 && signature.length === 64, 'Invalid signature format');
  const fingerprint = hash(key);
  if (expected !== undefined) assert.equal(fingerprint, expected, 'Unexpected signing key');
  const publicKey = createPublicKey({format:'jwk', key:{kty:'OKP', crv:'Ed25519', x:key.toString('base64url')}});
  assert(verify(null, payload, publicKey, signature), 'Invalid signature');
  const decoded = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(payload));
  const info = catalog(dirname(resolve(index)), decoded);
  // Notes are optional in schema 1. Compare their default only after checking the original signed bytes.
  for (const entry of decoded.addons) {
    if (!Object.hasOwn(entry, 'notes')) entry.notes = '';
  }
  assert.deepStrictEqual(decoded, info, 'Signed metadata does not match the ZIP files');
  return {info, fingerprint, envelope};
}

function serve(index: string, cert: string, tlsKey: string, port: number) {
  assert(Number.isInteger(port) && port >= 1024 && port <= 65535, 'Invalid HTTPS port');
  const {fingerprint} = verified(index);
  const server = createServer({cert:read(cert, 16384), key:read(tlsKey, 8192)}, (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method !== 'GET' || !req.url?.match(/^\/[A-Za-z0-9._-]+$/)) {
      res.writeHead(404).end();
      return;
    }
    try {
      const {info, envelope} = verified(index, fingerprint);
      if (req.url === '/index.json') {
        res.writeHead(200, {'Content-Type':'application/json'}).end(envelope);
        return;
      }
      const entry = info.addons.find(item => '/' + item.file === req.url);
      if (!entry) { res.writeHead(404).end(); return; }
      const bytes = read(resolve(dirname(index), entry.file), maxZip);
      assert.equal(hash(bytes), entry.sha256);
      res.writeHead(200, {'Content-Type':'application/zip'}).end(bytes);
    } catch { res.writeHead(503).end(); }
  });
  server.listen(port, '127.0.0.1', () => {
    console.log('SHA-256', fingerprint);
    console.log('Local: https://127.0.0.1:' + port + '/index.json');
    console.log('Android emulator: https://10.0.2.2:' + port + '/index.json');
  });
}

export function repositoryCommand(args: string[]) {
  const [action, file, arg, tlsKey, port] = args;
  if (action === 'keygen' && args.length === 2) {
    const {privateKey} = generateKeyPairSync('ed25519');
    writeFileSync(file, privateKey.export({format:'pem', type:'pkcs8'}), {flag:'wx', mode:0o600});
  } else if (action === 'fingerprint' && args.length === 2) {
    const key = createPublicKey(read(file, 8192));
    assert.equal(key.asymmetricKeyType, 'ed25519');
    console.log('SHA-256', hash(Buffer.from(key.export({format:'jwk'}).x!, 'base64url')));
  } else if (action === 'sign' && args.length === 3) {
    signIndex(file, arg);
  } else if (action === 'verify' && (args.length === 2 || args.length === 3)) {
    const {info, fingerprint} = verified(file, arg);
    console.log(info.name, 'revision', info.revision, 'addons', info.addons.length, 'SHA-256', fingerprint);
  } else if (action === 'serve' && (args.length === 4 || args.length === 5)) {
    serve(file, arg, tlsKey, Number(port ?? 8743));
  } else throw new Error('Expected repo keygen, fingerprint, sign, verify or serve. See --help.');
}
