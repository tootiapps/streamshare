import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {sign} from 'node:crypto';
import {mkdtemp, mkdir, writeFile, rm, readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {createServer} from 'node:net';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(testDirectory, '..');
const repositoryRoot = path.resolve(packageRoot, '../..');
const executable = path.join(packageRoot, 'dist/index.js');
const exampleRoot = path.join(repositoryRoot, 'packages/example-plugin');

function run(args, cwd = exampleRoot) {
  return spawnSync(process.execPath, [executable, ...args], {
    cwd,
    encoding: 'utf8',
  });
}

test('prints discoverable help and package version', async () => {
  const help = run(['--help']);
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /validate \[--app-version/);
  assert.match(help.stdout, /dev \[--port/);

  assert.match(help.stdout, /--tv/);
  const invalid = run(['dev', '--tv', '--port', '80']);
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /1024/);
  const version = run(['--version'], packageRoot);
  assert.equal(version.status, 0, version.stderr);
  const manifest = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));
  assert.equal(version.stdout.trim(), manifest.version);
});

test('validates the public example and its application compatibility', () => {
  const result = run(['validate', '--app-version', '3.13.1']);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Manifest valid: com\.tootiapps\.streamshare\.hello@1\.0\.0/);
  assert.match(result.stdout, /Compatible with StreamShare 3\.13\.1/);
});

test('rejects incompatible application versions and unknown commands', () => {
  const incompatible = run(['validate', '--app-version', '4.0.0']);
  assert.equal(incompatible.status, 1);
  assert.match(incompatible.stderr, /does not include StreamShare 4\.0\.0/);

  const unknown = run(['publish']);
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown command 'publish'/);
});

test('TV validation accepts source and automation addons before opening a port', () => {
  const automation = run(['validate', '--tv', '--app-version', '4.0.0-tv']);
  assert.equal(automation.status, 0, automation.stderr);
  const source = run(['validate', '--tv', '--app-version', '4.0.0-tv'],
    path.join(repositoryRoot, 'packages/example-source-addon'));
  assert.equal(source.status, 0, source.stderr);
});

test('the mobile version accepts both examples', () => {
  for (const example of ['example-plugin', 'example-source-addon']) {
    const validation = run(['validate', '--app-version', '4.0.0-mobile'],
      path.join(repositoryRoot, 'packages', example));
    assert.equal(validation.status, 0, validation.stderr);
  }
});

test('TV warns about ignored events and rejects reserved player addons', async t => {
  const cwd = await mkdtemp(path.join(tmpdir(), 'tv-validate-'));
  t.after(() => rm(cwd, {force: true, recursive: true}));
  const manifest = JSON.parse(await readFile(path.join(exampleRoot, 'manifest.json'), 'utf8'));
  await mkdir(path.join(cwd, 'src'));
  await writeFile(path.join(cwd, 'src/index.ts'), '');
  const save = data => writeFile(path.join(cwd, 'manifest.json'), JSON.stringify(data));
  await save({...manifest, adult: true, permissions: {network: [], extended_runtime: true},
    subscriptions: [{event: 'media:started'}, {event: 'future:event'}]});
  const result = run(['validate', '--tv'], cwd);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /cannot receive playback events/);
  assert.match(result.stderr, /ignores unknown event/);
  await save({...manifest, type: 'player'});
  const reserved = run(['validate', '--tv'], cwd);
  assert.equal(reserved.status, 1);
  assert.match(reserved.stderr, /source and automation/);
});

test('TV serves only the last successful build and updates paths after manifest edits', {timeout: 20000}, async t => {
  const cwd = await mkdtemp(path.join(tmpdir(), 'tv-cli-'));
  t.after(() => rm(cwd, {force: true, recursive: true}));
  const manifest = JSON.parse(await readFile(path.join(repositoryRoot, 'packages/example-source-addon/manifest.json'), 'utf8'));
  const save = data => writeFile(path.join(cwd, 'manifest.json'), JSON.stringify(data));
  await mkdir(path.join(cwd, 'src'));
  await writeFile(path.join(cwd, 'src/index.ts'), 'console.log("demo");');
  await save(manifest);
  const server = createServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  const child = spawn(process.execPath, [executable, 'dev', '--tv', '--port', String(port)], {cwd});
  t.after(() => { child.kill(); });
  let log = '';
  child.stdout.on('data', data => { log += data; });
  child.stderr.on('data', data => { log += data; });
  const waitFor = async text => {
    for (let i = 0; i < 80 && !log.includes(text) && child.exitCode === null; i++) await delay(50);
    assert.ok(log.includes(text), log);
    log = '';
  };
  const get = (file, options) => fetch('http://127.0.0.1:' + port + '/' + file, options);
  await waitFor('Ready to test');
  assert.equal((await get('src/index.ts')).status, 404);
  assert.equal((await get('manifest.json', {headers: {Origin: 'https://example.org'}})).status, 404);
  assert.equal((await get(manifest.main)).status, 200);
  await save({...manifest, icon: 'assets/new.svg'});
  await waitFor('Reload failed');
  assert.deepEqual(await (await get('manifest.json')).json(), manifest);
  await mkdir(path.join(cwd, 'assets'));
  await writeFile(path.join(cwd, 'assets/new.svg'), '<svg/>');
  await save({...manifest, icon: 'assets/new.svg', main: 'dist/updated.js'});
  await waitFor('HMR notification');
  assert.equal((await get(manifest.main)).status, 404);
  assert.equal((await get('dist/updated.js')).status, 200);
  assert.equal(await (await get('assets/new.svg')).text(), '<svg/>');
});

test('repository signing binds the key, version and reproducible archive', async t => {
  const temp = await mkdtemp(path.join(tmpdir(), 'addon-repo-'));
  t.after(() => rm(temp, {recursive: true, force: true}));
  const key = path.join(temp, 'signing.pem');
  const folder = path.join(temp, 'out');
  const descriptor = path.join(folder, 'descriptor.json');
  const index = path.join(folder, 'index.json');
  const file = 'com.tootiapps.streamshare.hello-1.0.0.zip';
  const zip = path.join(folder, file);
  const check = (...args) => {
    const result = run(args);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };
  check('build', '--output', folder);
  const bytes = await readFile(zip);
  check('build', '--output', folder);
  assert.deepEqual(await readFile(zip), bytes);
  check('repo','keygen',key);
  assert.equal(run(['repo','keygen',key]).status, 1);
  const data = {id:'org.example.addons', name:'Example', revision:1, expires:4102444800, addons:[{file}]};
  const save = data => writeFile(descriptor, JSON.stringify(data));
  await save({...data, expires:1});
  assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  await save({...data, addons:[{file:'../outside.zip'}]});
  assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  await save({...data, addons:[{file},{file}]});
  assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  await save({...data, addons:[{file, category:'unknown'}]});
  assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  for (const topics of [{categories:['movies','film']}, {categories:['movies','movies']},
    {categories:['tools'],category:'tools'}, {categories:[]}]) {
    await save({...data, addons:[{file, ...topics}]});
    assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  }
  await save({...data, addons:[{file, categories:['movies','series']}]});
  const fingerprint = check('repo','sign',descriptor,key).trim().split(' ').at(-1);
  assert.equal(check('repo','fingerprint',key).trim().split(' ').at(-1), fingerprint);
  assert.match(fingerprint, /^[a-f0-9]{64}$/);
  check('repo','verify',index,fingerprint);
  assert.equal(run(['repo','verify',index,'0'.repeat(64)]).status, 1);
  assert.equal(run(['repo','sign',descriptor,key]).status, 1);
  const original = JSON.parse(await readFile(index, 'utf8'));
  const payload = JSON.parse(Buffer.from(original.payload, 'base64'));
  assert.deepEqual(payload.addons[0].categories, ['movies','series']);
  delete payload.addons[0].categories;
  payload.addons[0].category = 'movies-series';
  const legacy = Buffer.from(JSON.stringify(payload));
  await writeFile(index, JSON.stringify({...original, payload:legacy.toString('base64')}));
  assert.equal(run(['repo','verify',index]).status, 1);
  await writeFile(index, JSON.stringify({...original, payload:legacy.toString('base64'),
    signature:sign(null, legacy, await readFile(key)).toString('base64')}));
  check('repo','verify',index,fingerprint);
  delete payload.addons[0].category;
  delete payload.addons[0].notes;
  const noNotes = Buffer.from(JSON.stringify(payload));
  await writeFile(index, JSON.stringify({...original, payload:noNotes.toString('base64'),
    signature:sign(null, noNotes, await readFile(key)).toString('base64')}));
  check('repo','verify',index,fingerprint);
  await writeFile(index, JSON.stringify({...original, signature:Buffer.alloc(64).toString('base64')}));
  assert.equal(run(['repo','verify',index]).status, 1);
  await writeFile(index, JSON.stringify(original));
  await writeFile(zip, Buffer.concat([bytes, Buffer.from('altered')]));
  assert.equal(run(['repo','verify',index]).status, 1);
});
