import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createFixture } from '../../../server/test-support/fixture.mjs';

// Original checker, fresh disposable schema and temporary PDFs per resource.
const files = ['01-auth.md', '02-campaigns.md', '03-interview-setup.md',
  '04-applications.md', '05-schedule.md', '06-interviews.md',
  '07-results.md', '08-notifications.md'];
const report = [];
for (const file of files) {
  const fixture = await createFixture();
  try {
    const target = `checks/pa6/api-docs/${file.replace('.md', '.json')}`;
    const child = spawn(process.execPath, ['contract-check.mjs', '--repo', '.',
      '--base', fixture.base, '--only', file, '--json', target], { windowsHide: true });
    let output = '';
    child.stdout.on('data', (data) => { output += data; });
    child.stderr.on('data', (data) => { output += data; });
    const code = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('exit', resolve);
    });
    await writeFile(target.replace('.json', '.txt'), output);
    const result = JSON.parse(await readFile(target, 'utf8'));
    report.push({ file, exit: code, examples: result.examples.length,
      passed: result.examples.filter((row) => row.ok).length, fails: result.fails,
      covered: result.covered });
    console.log(`${file}: ${report.at(-1).passed}/${result.examples.length}, exit ${code}`);
    assert.equal(code, 0, output);
  } finally {
    await fixture.dispose();
  }
}
const endpoints = new Set(report.flatMap((row) => row.covered));
assert.equal(endpoints.size, 27);
await writeFile('checks/pa6/api-docs/replay.json', JSON.stringify({
  date: '2026-12-15', runtime: process.version, mode: 'original default checker; not strict-values',
  files: report, total: report.reduce((sum, row) => sum + row.examples, 0),
  coveredEndpoints: endpoints.size,
}, null, 2) + '\n');
