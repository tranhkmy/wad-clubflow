import { mkdtempSync, mkdirSync, cpSync, readFileSync, writeFileSync, symlinkSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Deliberate PA5 demonstrations, never historical incidents. No original file is mutated.
const root = process.cwd();
mkdirSync(path.join(root, '.tmp'), { recursive: true });
const scratch = mkdtempSync(path.join(root, '.tmp', 'pa5-gate-demo-'));
const output = path.join(root, 'checks', 'pa5');
const run = (name, args, cwd = root) => {
  const result = spawnSync(process.execPath, args, { cwd, encoding: 'utf8', env: process.env });
  writeFileSync(
    path.join(output, name + '.txt'),
    `PA5 isolated deliberate demonstration\nCommand: node ${args.map((a) => (path.isAbsolute(a) ? path.relative(root, a) : a)).join(' ')}\nExit: ${result.status}\n${result.stdout ?? ''}${result.stderr ?? ''}`,
  );
  if (result.error || result.signal) throw result.error ?? new Error(result.signal);
  return result;
};
const ignorePath = path.join(scratch, 'empty-ignore');
writeFileSync(ignorePath, '');
const formatFile = path.join(scratch, 'format.js');
writeFileSync(formatFile, 'export const demonstration={value:1}\n');
const prettier = path.join(root, 'node_modules/prettier/bin/prettier.cjs');
const formatRed = run('format-demo-red', [
  prettier,
  '--check',
  formatFile,
  '--config',
  path.join(root, '.prettierrc.json'),
  '--ignore-path',
  ignorePath,
]);
run('format-demo-fix', [
  prettier,
  '--write',
  formatFile,
  '--config',
  path.join(root, '.prettierrc.json'),
  '--ignore-path',
  ignorePath,
]);
const formatGreen = run('format-demo-green', [
  prettier,
  '--check',
  formatFile,
  '--config',
  path.join(root, '.prettierrc.json'),
  '--ignore-path',
  ignorePath,
]);
const lintFile = path.join(scratch, 'lint.mjs');
writeFileSync(lintFile, 'pa5UndefinedIdentifier;\n');
const eslint = path.join(root, 'node_modules/eslint/bin/eslint.js');
const lintRed = run('lint-demo-red', [eslint, '--no-ignore', '--max-warnings=0', lintFile]);
writeFileSync(lintFile, 'export const demonstration = 1;\n');
const lintGreen = run('lint-demo-green', [eslint, '--no-ignore', '--max-warnings=0', lintFile]);
const server = path.join(scratch, 'server');
mkdirSync(server);
for (const name of ['src', 'db', 'test', 'test-support', 'package.json'])
  cpSync(path.join(root, 'server', name), path.join(server, name), { recursive: true });
symlinkSync(path.join(root, 'server/node_modules'), path.join(server, 'node_modules'), 'junction');
const auth = path.join(server, 'src/controllers/auth-controller.mjs');
const original = readFileSync(auth, 'utf8');
if (!original.includes('Email or password is incorrect.'))
  throw new Error('Mutation anchor absent');
writeFileSync(
  auth,
  original.replace('Email or password is incorrect.', 'PA5 deliberate incorrect refusal.'),
);
const testArgs = ['--test', '--test-concurrency=1', 'test/auth.test.mjs'];
const testRed = run('test-demo-red', testArgs, server);
writeFileSync(auth, original);
const testGreen = run('test-demo-green', testArgs, server);
if (
  formatRed.status !== 1 ||
  formatGreen.status !== 0 ||
  lintRed.status !== 1 ||
  lintGreen.status !== 0 ||
  testRed.status !== 1 ||
  testGreen.status !== 0 ||
  !testRed.stdout.includes('AssertionError') ||
  !testRed.stdout.includes('ok 1')
)
  throw new Error(
    'Demonstration did not establish semantic RED and GREEN with a successful login control',
  );
console.log('All three isolated gates failed meaningfully and passed after restoration.');
