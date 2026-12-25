import assert from 'node:assert/strict';
import ts from 'typescript';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(testDirectory, '..');
const repositoryRoot = path.resolve(packageRoot, '../..');
const require = createRequire(import.meta.url);
const {
  assertPluginCompatibleWithApplication,
  isPluginCompatibleWithApplication,
  PluginCompatibilityError,
} = require('../dist/index.js');

const readJson = (filePath) => JSON.parse(readFileSync(filePath, 'utf8'));
const matrix = readJson(path.join(packageRoot, 'compatibility.json'));
const sdkPackage = readJson(path.join(packageRoot, 'package.json'));
const exampleManifest = readJson(path.join(repositoryRoot, 'packages/example-plugin/manifest.json'));
const sourceExampleManifest = readJson(path.join(repositoryRoot, 'packages/example-source-addon/manifest.json'));

test('compatibility helpers accept supported hosts and reject unsupported hosts', () => {
  assert.equal(isPluginCompatibleWithApplication(exampleManifest, '3.13.0'), true);
  assert.equal(isPluginCompatibleWithApplication(exampleManifest, '3.14.0'), true);
  assert.equal(isPluginCompatibleWithApplication(exampleManifest, '4.0.0'), false);
  assert.doesNotThrow(() => assertPluginCompatibleWithApplication(exampleManifest, '3.13.1'));
  assert.throws(
    () => assertPluginCompatibleWithApplication(exampleManifest, '4.0.0'),
    PluginCompatibilityError,
  );
});

test('machine-readable matrix matches the SDK and supported application versions', () => {
  assert.equal(matrix.schemaVersion, 1);
  assert.equal(matrix.sdk.latestTested, sdkPackage.version);

  const {minimum, latestTested, targets} = matrix.application;
  assert.match(minimum, /^\d+\.\d+\.\d+$/);
  assert.match(latestTested, /^\d+\.\d+\.\d+$/);
  assert.match(targets.tv, /^\d+\.\d+\.\d+-tv$/);
  assert.match(targets.mobile, /^\d+\.\d+\.\d+-mobile$/);
  for (const version of [minimum, latestTested, targets.tv, targets.mobile]) {
    for (const manifest of [exampleManifest, sourceExampleManifest]) {
      assert.equal(
        isPluginCompatibleWithApplication(manifest, version),
        true,
        `${manifest.id} must support StreamShare ${version}.`,
      );
    }
  }
});

// Even when the version numbers match, the current tree may contain unreleased changes.
for (const [label, manifest, version] of [
  ['minimum', require.resolve('sdk-minimum/package.json'), matrix.sdk.minimum],
  ['workspace', path.join(packageRoot, 'package.json'), matrix.sdk.latestTested],
]) {
  test(`public examples typecheck with the ${label} SDK (${version})`, () => {
    const sdk = readJson(manifest);
    assert.equal(sdk.name, sdkPackage.name);
    assert.equal(sdk.version, version);
    const types = path.resolve(path.dirname(manifest), sdk.types);
    for (const example of ['example-plugin', 'example-source-addon']) {
      const root = path.join(repositoryRoot, 'packages', example);
      const config = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
      assert.ifError(config.error);
      const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root, {
        noEmit: true,
        paths: { [sdk.name]: [types] },
      });
      const program = ts.createProgram(parsed.fileNames, parsed.options);
      const diagnostics = [...parsed.errors, ...ts.getPreEmitDiagnostics(program)];
      assert.equal(diagnostics.length, 0, ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCurrentDirectory: () => root, getNewLine: () => '\n', getCanonicalFileName: name => name,
      }));
      assert.ok(program.getSourceFile(types), `${example} must import the selected SDK`);
    }
  });
}

test('publication metadata keeps the SDK package explicit and auditable', () => {
  assert.equal(sdkPackage.private, undefined);
  assert.equal(sdkPackage.license, 'ISC');
  assert.equal(sdkPackage.publishConfig.access, 'public');
  assert.equal(sdkPackage.publishConfig.provenance, true);
  assert.equal(sdkPackage.repository.directory, 'packages/plugin-sdk');
  assert.ok(sdkPackage.files.includes('dist'));
  assert.ok(sdkPackage.files.includes('LICENSE'));
  assert.ok(sdkPackage.files.includes('compatibility.json'));
});
