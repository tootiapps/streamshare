#!/usr/bin/env node

import { repositoryCommand } from './repository.js';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import chokidar from 'chokidar';
import * as esbuild from 'esbuild';
import path from 'path';
import fs from 'fs';
import AdmZip from 'adm-zip';
import os from 'os';
import {
  assertPluginCompatibleWithApplication,
  assertPluginManifest,
  type PluginManifest,
} from '@streamshare/plugin-sdk';

const cwd = process.cwd();
const MAX_ICON_BYTES = 512 * 1024;
const ICON_EXTENSIONS = new Set(['.svg', '.png', '.webp']);

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function optionValue(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  const value = args[index + 1];
  if (!value || value.startsWith('--')) throw new Error(`${name} requires a value.`);
  return value;
}

function developmentPort(args: string[]): number {
  const raw = optionValue(args, '--port') ?? process.env.PORT ?? '3000';
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid development server port '${raw}'.`);
  }
  return port;
}

function deviceAddresses(port: number): string[] {
  const addresses = new Set<string>();
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries ?? []) {
      if (entry.family === 'IPv4' && !entry.internal) addresses.add(`${entry.address}:${port}`);
    }
  }
  return [...addresses].sort();
}

function validatePackagePath(value: string, field: string) {
  if (path.isAbsolute(value) || value.split(/[\\/]/).includes('..')) {
    throw new Error(`${field} must stay inside the plugin directory`);
  }
}

function validateIcon(icon: unknown) {
  if (icon === undefined) return;
  if (typeof icon !== 'string' || !icon.trim()) {
    throw new Error('manifest.icon must be a non-empty package-relative path');
  }
  validatePackagePath(icon, 'manifest.icon');
  const extension = path.extname(icon).toLowerCase();
  if (!ICON_EXTENSIONS.has(extension)) {
    throw new Error('manifest.icon must be an SVG, PNG or WebP file');
  }
  const iconPath = path.join(cwd, icon);
  if (!fs.existsSync(iconPath) || !fs.statSync(iconPath).isFile()) {
    throw new Error(`manifest.icon file not found: ${icon}`);
  }
  if (fs.statSync(iconPath).size > MAX_ICON_BYTES) {
    throw new Error('manifest.icon must not exceed 512 KiB');
  }
}

// Load manifest.json
function loadManifest(): {manifest: PluginManifest; manifestPath: string} {
  const manifestPath = path.join(cwd, 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`manifest.json not found in ${cwd}`);
  }

  try {
    const manifest: unknown = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assertPluginManifest(manifest);
    validateIcon(manifest.icon);
    return {
      manifest,
      manifestPath
    };
  } catch (error: unknown) {
    throw new Error(`Could not read manifest.json: ${errorMessage(error)}`);
  }
}

// Determine entry point
function getEntryPoint() {
  const entryPoint = fs.existsSync(path.join(cwd, 'src/index.ts'))
    ? 'src/index.ts'
    : fs.existsSync(path.join(cwd, 'src/main.ts'))
      ? 'src/main.ts'
      : 'src/index.js';

  if (!fs.existsSync(path.join(cwd, entryPoint))) {
    throw new Error(`Entry point ${entryPoint} not found in ${cwd}`);
  }
  return entryPoint;
}

function validateProject(applicationVersion?: string, tv = false) {
  const {manifest, manifestPath} = loadManifest();
  const entryPoint = getEntryPoint();
  if (tv) {
    if (manifest.type !== 'source' && manifest.type !== 'automation') {
      throw new Error('TV development supports source and automation addons only.');
    }
    if (!manifest.main.endsWith('.js')) throw new Error('TV requires a .js entry script.');
    const events = new Set(['app:started', 'plugin:installed', 'media:started', 'media:progress', 'media:ended']);
    for (const {event} of manifest.subscriptions ?? []) {
      if (!events.has(event)) console.warn(`[CLI] TV ignores unknown event '${event}'.`);
      if (manifest.adult && event.startsWith('media:')) {
        console.warn('[CLI] Protected TV addons cannot receive playback events.');
      }
    }
    for (const file of [manifest.main, manifest.icon]) {
      if (file && !file.split('/').every(part => /^[A-Za-z0-9._-]+$/.test(part) && part !== '.' && part !== '..')) {
        throw new Error('TV package paths must use simple file names and forward slashes.');
      }
    }
  }
  if (applicationVersion) assertPluginCompatibleWithApplication(manifest, applicationVersion);
  console.log(`[CLI] Manifest valid: ${manifest.id}@${manifest.version} (${manifest.type})`);
  console.log(`[CLI] Entry point: ${entryPoint} -> ${manifest.main}`);
  if (applicationVersion) console.log(`[CLI] Compatible with StreamShare ${applicationVersion}.`);
  return {manifest, manifestPath, entryPoint};
}

// Compile plugin
async function compile(entryPoint: string, mainOut: string, isProduction = false) {
  console.log(`[CLI] Compiling for ${isProduction ? 'production' : 'development'} (${entryPoint} -> ${mainOut})...`);
  try {
    await esbuild.build({
      entryPoints: [entryPoint],
      outfile: mainOut,
      bundle: true,
      format: 'iife',
      minify: isProduction,
      sourcemap: !isProduction ? 'inline' : false,
    });
    console.log(`[CLI] Compilation successful!`);
    return true;
  } catch (error: unknown) {
    console.error(`[CLI] [Error] Compilation failed: ${errorMessage(error)}`);
    return false;
  }
}

// Command: Dev Mode (Start local HTTP/WS server and watch file changes)
async function runDevMode(port: number, applicationVersion?: string, tv = false) {
  console.log(`[CLI] Starting StreamShare plugins development server...`);
  const {manifest, manifestPath, entryPoint} = validateProject(applicationVersion, tv);
  const mainOut = manifest.main || 'dist/index.js';

  // Initial build
  if (!await compile(entryPoint, mainOut, false)) {
    throw new Error('Initial development build failed.');
  }

  const app = express();

  // Keep the last complete TV build available while files are being edited.
  function tvFiles(project: PluginManifest) {
    const files = new Map<string, Buffer>();
    const put = (name: string, value: Buffer, limit: number) => {
      if (!value.length || value.length > limit) throw new Error(`${name} must be 1 to ${limit} bytes for TV.`);
      files.set('/' + name, value);
    };
    put('manifest.json', Buffer.from(JSON.stringify(project)), 65536);
    put(project.main, fs.readFileSync(project.main), 2 * 1024 * 1024);
    if (project.icon) put(project.icon, fs.readFileSync(project.icon), MAX_ICON_BYTES);
    return files;
  }
  let published = tv ? tvFiles(manifest) : undefined;
  if (tv) {
    app.use((req, res) => {
      const file = published?.get(req.path);
      if (req.headers.origin || !file || !['GET', 'HEAD'].includes(req.method)) {
        res.sendStatus(404);
        return;
      }
      res.set('Cache-Control', 'no-store').type(path.extname(req.path)).send(file);
    });
  }

  if (!tv) app.use((_req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', '*');
    next();
  });

  app.get('/manifest.json', (_req, res) => {
    res.set('Cache-Control', 'no-store');
    res.sendFile(manifestPath);
  });

  app.use('/dist', express.static(path.join(cwd, 'dist')));
  app.use(express.static(cwd));

  const server = await new Promise<ReturnType<typeof app.listen>>((resolve, reject) => {
    const candidate = app.listen(port, tv ? '127.0.0.1' : '0.0.0.0');
    const onError = (error: unknown) => {
      candidate.off('listening', onListening);
      reject(new Error(`Development server could not listen on port ${port}: ${errorMessage(error)}`));
    };
    const onListening = () => {
      candidate.off('error', onError);
      resolve(candidate);
    };
    candidate.once('error', onError);
    candidate.once('listening', onListening);
  });

  console.log(`[CLI] HTTP server: http://localhost:${port}`);
  if (tv) console.log(`[CLI] TV: adb reverse tcp:${port} tcp:${port}`);
  else for (const address of deviceAddresses(port)) {
    console.log(`[CLI] Device address: ${address}`);
  }
  console.log(`[CLI] Ready to test in development mode.`);

  // WebSocket Server for logs and HMR
  const wss = new WebSocketServer({ server, verifyClient: ({ req }: { req: import('node:http').IncomingMessage }) => !tv || !req.headers.origin });
  const clients = new Set<WebSocket>();

  wss.on('connection', (ws) => {
    console.log(`[CLI] [WS] New client connected.`);
    clients.add(ws);

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === 'log') {
          const level = data.level || 'info';
          const payload = data.payload || [];
          const prefix = `[PLUGIN][${level.toUpperCase()}]`;
          if (level === 'error') {
            console.error(prefix, ...payload);
          } else if (level === 'warn') {
            console.warn(prefix, ...payload);
          } else {
            console.log(prefix, ...payload);
          }
        }
      } catch (err) {
        console.error(`[CLI] [WS] Message parsing error:`, err);
      }
    });

    ws.on('close', () => {
      clients.delete(ws);
      console.log(`[CLI] [WS] Client disconnected.`);
    });
  });

  // Watcher
  let outputPath = path.resolve(mainOut);
  const watcher = chokidar.watch(['src', 'assets', 'manifest.json'], {
    ignored: /(^|[\/\\])\../,
    persistent: true,
    ignoreInitial: true,
  });

  async function rebuild(filePath: string) {
    console.log(`[CLI] File change detected: ${filePath}`);
    const project = validateProject(applicationVersion, tv);
    outputPath = path.resolve(project.manifest.main);
    const success = await compile(project.entryPoint, project.manifest.main, false);
    if (success) {
      if (tv) published = tvFiles(project.manifest);
      console.log(`[CLI] HMR notification (Reload) sent to connected clients...`);
      const reloadMsg = JSON.stringify({ type: 'RELOAD' });
      for (const client of clients) {
        if (client.readyState === WebSocket.OPEN) {
          client.send(reloadMsg);
        }
      }
    }
  }
  let pending = Promise.resolve();
  let debounce: ReturnType<typeof setTimeout>;
  watcher.on('all', (event, filePath) => {
    if (event !== 'add' && event !== 'change' && event !== 'unlink') return;
    if (path.resolve(filePath) === outputPath) return;
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      pending = pending.then(() => rebuild(filePath)).catch(error => {
        console.error(`[CLI] [Error] Reload failed: ${errorMessage(error)}`);
      });
    }, 100);
  });
}

// Command: Packaging (Create a .zip archive ready for distribution)
async function packagePlugin(applicationVersion?: string, output?: string) {
  console.log(`[CLI] Preparing plugin package (Packaging)...`);
  const {manifest, manifestPath, entryPoint} = validateProject(applicationVersion);
  const mainOut = manifest.main || 'dist/index.js';

  // 1. Compile in production mode (minified, without sourcemaps)
  const success = await compile(entryPoint, mainOut, true);
  if (!success) {
    throw new Error('Could not compile the script for the package.');
  }

  // 2. Create the zip archive
  const zip = new AdmZip();

  // Add manifest.json to the archive root
  zip.addLocalFile(manifestPath);

  // Add the bundled script inside its respective folder
  const mainOutAbs = path.join(cwd, mainOut);
  if (!fs.existsSync(mainOutAbs)) {
    throw new Error(`Compiled script not found: ${mainOutAbs}`);
  }
  const zipDestDir = path.dirname(mainOut);
  zip.addLocalFile(mainOutAbs, zipDestDir !== '.' ? zipDestDir : undefined);

  // Add assets folder if present
  const assetsDir = path.join(cwd, 'assets');
  if (fs.existsSync(assetsDir) && fs.statSync(assetsDir).isDirectory()) {
    zip.addLocalFolder(assetsDir, 'assets');
  }
  if (manifest.icon && !manifest.icon.replace(/\\/g, '/').startsWith('assets/')) {
    const iconPath = path.join(cwd, manifest.icon);
    const iconDestDir = path.dirname(manifest.icon);
    zip.addLocalFile(iconPath, iconDestDir !== '.' ? iconDestDir : undefined);
  }

  // Zip filename format: <plugin-id>-<version>.zip
  const zipName = `${manifest.id}-${manifest.version}.zip`;
  const zipPath = path.resolve(output || cwd, zipName);
  if (output) {
    fs.mkdirSync(output, {recursive: true});
    // A rebuild of the same version must preserve its digest.
    for (const entry of zip.getEntries()) entry.header.time = new Date(2000, 0, 1);
  }

  try {
    zip.writeZip(zipPath);
    const size = fs.statSync(zipPath).size;
    console.log(`[CLI] Package created: ${zipPath} (${size} bytes)`);
  } catch (error: unknown) {
    throw new Error(`Could not write ZIP file: ${errorMessage(error)}`);
  }
}

function printHelp() {
  console.log(`StreamShare addon CLI

Usage:
  streamshare-plugin-cli dev [--port <port>] [--app-version <version>] [--tv]
  streamshare-plugin-cli validate [--app-version <version>] [--tv]
  streamshare-plugin-cli build [--app-version <version>] [--output <directory>]
  streamshare-plugin-cli repo keygen <private.pem>
  streamshare-plugin-cli repo fingerprint <publisher.pem>
  streamshare-plugin-cli repo sign <descriptor.json> <private.pem>
  streamshare-plugin-cli repo verify <index.json> [expected-key-sha256]
  streamshare-plugin-cli repo serve <index.json> <cert.pem> <tls-key.pem> [port]
  streamshare-plugin-cli package [--app-version <version>]
  streamshare-plugin-cli --version

Commands:
  dev       Validate, compile, serve and reload an addon during development.
  --tv      Check TV addon support. In dev, serve only the manifest, script and icon on loopback for adb reverse.
  validate  Validate manifest.json, its icon and the source entry point.
  build     Create the installation ZIP (alias: package).
`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h') || args[0] === 'help') {
    printHelp();
    return;
  }
  if (args.includes('--version') || args.includes('-v')) {
    const metadata = JSON.parse(fs.readFileSync(path.join(__dirname, '../package.json'), 'utf8')) as {version: string};
    console.log(metadata.version);
    return;
  }

  const command = args[0]?.startsWith('--') ? 'dev' : (args.shift() ?? 'dev');
  const applicationVersion = optionValue(args, '--app-version');

  if (command === 'dev') {
    const tv = args.includes('--tv');
    const port = developmentPort(args);
    if (tv && port < 1024) throw new Error('TV development requires a port from 1024 to 65535.');
    await runDevMode(port, applicationVersion, tv);
  } else if (command === 'validate') {
    validateProject(applicationVersion, args.includes('--tv'));
  } else if (command === 'build' || command === 'package') {
    await packagePlugin(applicationVersion, optionValue(args, '--output'));
  } else if (command === 'repo') {
    repositoryCommand(args);
  } else {
    throw new Error(`Unknown command '${command}'. Run with --help to list supported commands.`);
  }
}

void main().catch((error: unknown) => {
  console.error(`[CLI] [Error] ${errorMessage(error)}`);
  process.exitCode = 1;
});
