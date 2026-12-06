import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { randomUUID, scrypt as scryptCallback } from 'node:crypto';
import { promisify } from 'node:util';
import { mkdtemp, readFile, writeFile, rm, access } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { loadConfig } from '../src/config/env.mjs';
import { createDatabase } from '../src/db/database.mjs';
import { startServer } from '../src/start.mjs';

const derive = promisify(scryptCallback);
const schemaName = 'cf_seed_' + randomUUID().replaceAll('-', '');
assert.match(schemaName, /^cf_seed_[a-f0-9]{32}$/);
const table = (name) => {
  assert.match(name, /^[a-z_]+$/);
  return '"' + schemaName + '"."' + name + '"';
};
const config = { ...loadConfig(), appToday: '2026-11-29T09:00:00+07:00' };
let seedDatabase;
let database;
let uploadDir;
let initial;
const accounts = {
  exec: ['executive', 'exec@clubflow.test', 'exec-demo'],
  studentA: ['applicant', 'studenta@clubflow.test', 'studenta-demo'],
  studentB: ['applicant', 'studentb@clubflow.test', 'studentb-demo'],
  'int-content': ['interviewer', 'int-content@clubflow.test', 'int-content-demo'],
  'int-comms': ['interviewer', 'int-comms@clubflow.test', 'int-comms-demo'],
};

before(async () => {
  // Missing seed implementation is setup failure, not R1-R8/security proof.
  ({ seedDatabase } = await import('../db/seed.mjs'));
  uploadDir = await mkdtemp(path.join(os.tmpdir(), 'clubflow-seed-'));
  config.uploadDir = uploadDir;
  database = createDatabase(config);
  await seedDatabase(config, { schemaName });
});

after(async () => {
  try {
    if (database) {
      try { await database.query('DROP SCHEMA IF EXISTS "' + schemaName + '" CASCADE'); }
      finally { await database.close(); }
    }
  } finally {
    if (uploadDir) {
      // Only remove this harness-generated immediate child of the OS temp folder.
      assert.equal(path.dirname(path.resolve(uploadDir)), path.resolve(os.tmpdir()));
      assert.ok(path.basename(uploadDir).startsWith('clubflow-seed-'));
      await rm(uploadDir, { recursive: true, force: true });
    }
  }
});

async function rows(name, order = 'id') {
  assert.match(order, /^[a-z_]+$/);
  return (await database.query('SELECT * FROM ' + table(name) + ' ORDER BY "' + order + '"')).rows;
}

async function snapshot() {
  const users = (await rows('users')).map(({ password_hash, ...user }) => user);
  const cvs = (await rows('cvs')).map(({ storage_key, ...cv }) => cv);
  const applications = await rows('applications');
  return { users, cvs, applications, campaigns: await rows('campaigns'), clock: await rows('workflow_state', 'campaign_id') };
}

function storedPath(key) {
  assert.equal(typeof key, 'string');
  assert.match(key, /^[a-zA-Z0-9/_-]+\.pdf$/);
  const ownedRoot = path.join(uploadDir, 'clubflow');
  const target = path.resolve(ownedRoot, key);
  assert.ok(target.startsWith(ownedRoot + path.sep));
  return target;
}

function assertPdf(bytes) {
  assert.equal(bytes.length, 1024);
  assert.equal(bytes.subarray(0, 5).toString('ascii'), '%PDF-');
  const text = bytes.toString('latin1');
  assert.match(text, /\/Type\s*\/Page\b/);
  assert.match(text, /stream\r?\n[\s\S]+?endstream/);
  assert.match(text, /trailer[\s\S]*\/Root\s+\d+\s+0\s+R/);
  const start = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(text);
  assert.ok(start, 'PDF has a terminal startxref and EOF');
  assert.equal(text.slice(Number(start[1]), Number(start[1]) + 4), 'xref');
  const xref = text.slice(Number(start[1])).match(/^xref\s+0\s+(\d+)\s+([\s\S]*?)trailer/);
  assert.ok(xref, 'PDF has an ordinary cross-reference table');
  const entries = xref[2].trim().split(/\r?\n/);
  assert.equal(entries.length, Number(xref[1]));
  for (let id = 1; id < entries.length; id++) {
    const entry = /^(\d{10})\s+00000\s+n/.exec(entries[id]);
    assert.ok(entry);
    assert.ok(text.slice(Number(entry[1])).startsWith(id + ' 0 obj'));
  }
}

test('R3 seed creates five hash-only accounts, independent A01-A03 and complete initial references', async () => {
  const users = await rows('users');
  assert.equal(users.length, 5);
  const salts = new Set();
  for (const user of users) {
    const [role, email, password] = accounts[user.id];
    assert.equal(user.role, role);
    assert.equal(user.email, email);
    assert.ok(!Object.hasOwn(user, 'password'));
    const parts = user.password_hash.split('$');
    assert.equal(parts.length, 7);
    assert.deepEqual(parts.slice(0, 4), ['scrypt', '16384', '8', '1']);
    assert.match(parts[4], /^[0-9a-f]{32,}$/);
    assert.match(parts[5], /^[0-9a-f]{128}$/);
    assert.equal(parts[6], 'v1');
    salts.add(parts[4]);
    const computed = await derive(password, Buffer.from(parts[4], 'hex'), 64, { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 });
    assert.equal(computed.toString('hex'), parts[5]);
  }
  assert.equal(salts.size, 5);

  const apps = await rows('applications');
  assert.deepEqual(apps.map((a) => [a.id, a.applicant_id, a.position_id, a.status]), [
    ['A01', 'studentA', 'content-member', 'submitted'],
    ['A02', 'studentA', 'communications-member', 'submitted'],
    ['A03', 'studentB', 'design-member', 'rejected'],
  ]);
  assert.equal(apps[0].reviewer_notes, 'Relevant writing experience.');
  assert.ok(apps.slice(1).every((a) => a.reviewer_notes === null || a.reviewer_notes === ''));
  assert.equal((await rows('campaigns'))[0].status, 'published');
  const counts = {
    clubs: 1, departments: 3, positions: 3, interview_setups: 1,
    slots: 3, rooms: 2, selected_rooms: 2, room_availability: 6,
    interviewer_positions: 3, interviewer_availability: 6, application_availability: 6,
    schedules: 0, schedule_assignments: 0, interviews: 0, assessments: 0,
    result_decisions: 0, result_publications: 0, notifications: 0,
  };
  for (const [name, expected] of Object.entries(counts)) {
    assert.equal(Number((await database.query('SELECT count(*) AS n FROM ' + table(name))).rows[0].n), expected, name);
  }
  assert.deepEqual((await rows('positions')).map((p) => [p.id, p.quota]), [
    ['communications-member', 3], ['content-member', 3], ['design-member', 2],
  ]);
  const slots = await rows('slots');
  assert.deepEqual(slots.map((s) => s.id), ['slot-0900', 'slot-0920', 'slot-0940']);
  assert.equal(slots[0].starts_at.toISOString(), '2026-12-01T02:00:00.000Z');
  assert.equal(slots[2].ends_at.toISOString(), '2026-12-01T03:00:00.000Z');
  const counter = await database.query('SELECT next_value FROM ' + table('id_counters') + ' WHERE name=$1', ['application']);
  assert.equal(Number(counter.rows[0].next_value), 4);
  initial = await snapshot();
});

test('S5 seed creates real synthetic PDF structures with exact private metadata', async () => {
  const cvs = await rows('cvs');
  assert.deepEqual(cvs.map((cv) => [cv.id, cv.application_id, cv.file_name]), [
    ['cv-A01', 'A01', 'CV_StudentA_A01.pdf'],
    ['cv-A02', 'A02', 'CV_StudentA_A02.pdf'],
    ['cv-A03', 'A03', 'CV_StudentB_A03.pdf'],
  ]);
  for (const cv of cvs) {
    const bytes = await readFile(storedPath(cv.storage_key));
    assertPdf(bytes);
    assert.equal(cv.mime_type, 'application/pdf');
    assert.equal(Number(cv.size_bytes), bytes.length);
    assert.notEqual(path.basename(cv.storage_key), cv.file_name);
  }
});

test('R3 repeated seed removes A04 and stale app files, restores missing PDFs and preserves unrelated files', async () => {
  const outside = path.join(uploadDir, 'unrelated.txt');
  const stale = path.join(uploadDir, 'clubflow', 'stale-demo.pdf');
  await writeFile(outside, 'keep this unrelated file');
  await writeFile(stale, 'stale');
  const first = (await rows('cvs'))[0];
  await rm(storedPath(first.storage_key));

  await database.query('INSERT INTO ' + table('applications') +
    ' (id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status,reviewer_notes)' +
    ' SELECT $1,campaign_id,$2,position_id,$3,$4,$5,motivation,submitted_at,status,NULL FROM ' + table('applications') + ' WHERE id=$6',
    ['A04', 'studentA', 'Student A', '24120001', 'studenta@clubflow.test', 'A03']);
  await database.query('UPDATE ' + table('id_counters') + ' SET next_value=$1 WHERE name=$2', [5, 'application']);

  await seedDatabase(config, { schemaName });
  assert.deepEqual(await snapshot(), initial);
  assert.equal(await readFile(outside, 'utf8'), 'keep this unrelated file');
  await assert.rejects(access(stale), { code: 'ENOENT' });
  for (const cv of await rows('cvs')) assertPdf(await readFile(storedPath(cv.storage_key)));
  await seedDatabase(config, { schemaName });
  assert.deepEqual(await snapshot(), initial);
});

test('R7 ordinary listener restart preserves controlled persisted data, workflow clock and PDF bytes', async () => {
  await database.query('CREATE TABLE ' + table('restart_probe') + ' (id text PRIMARY KEY)');
  await database.query('INSERT INTO ' + table('restart_probe') + ' VALUES ($1)', ['persisted']);
  await database.query('UPDATE ' + table('workflow_state') + ' SET current_at=$1 WHERE campaign_id=$2',
    ['2026-11-30T18:00:00+07:00', 'CF-2026-01']);
  const cv = (await rows('cvs'))[0];
  const bytesBefore = await readFile(storedPath(cv.storage_key));
  for (let restart = 0; restart < 2; restart++) {
    const listener = await startServer({ ...config, port: 0 });
    try {
      const response = await fetch('http://127.0.0.1:' + listener.address().port + '/api/unknown');
      assert.equal(response.status, 404);
    } finally {
      listener.closeAllConnections();
      await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
    }
    assert.deepEqual((await database.query('SELECT id FROM ' + table('restart_probe'))).rows, [{ id: 'persisted' }]);
    assert.equal((await rows('workflow_state', 'campaign_id'))[0].current_at.toISOString(), '2026-11-30T11:00:00.000Z');
    assert.deepEqual(await readFile(storedPath(cv.storage_key)), bytesBefore);
  }
});

test('R3 schema rejects duplicate and cross-campaign applications while allowing incomplete and conflicting drafts', async () => {
  await assert.rejects(database.query('INSERT INTO ' + table('applications') +
    ' (id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status)' +
    ' SELECT $1,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status FROM ' +
    table('applications') + ' WHERE id=$2', ['A90', 'A01']), { code: '23505' });
  await database.query('INSERT INTO ' + table('campaigns') + ' (id,club_id,status) VALUES ($1,$2,$3)',
    ['CF-DRAFT-TEST', 'club-tech-media', 'draft']);
  await database.query('INSERT INTO ' + table('departments') + ' (id,campaign_id,name) VALUES ($1,$2,$3)',
    ['draft-department', 'CF-DRAFT-TEST', '']);
  await database.query('INSERT INTO ' + table('positions') + ' (id,campaign_id,department_id,title,quota) VALUES ($1,$2,$3,$4,NULL)',
    ['draft-position', 'CF-DRAFT-TEST', 'draft-department', '']);
  await assert.rejects(database.query('INSERT INTO ' + table('applications') +
    ' (id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status)' +
    ' SELECT $1,campaign_id,$2,$3,full_name,student_id,email,motivation,submitted_at,status FROM ' +
    table('applications') + ' WHERE id=$4', ['A91', 'studentB', 'draft-position', 'A01']), { code: '23503' });

  await database.query('INSERT INTO ' + table('schedules') + ' (campaign_id,state) VALUES ($1,$2)', ['CF-2026-01', 'draft']);
  for (const applicationId of ['A01', 'A02']) {
    await database.query('INSERT INTO ' + table('schedule_assignments') +
      ' (campaign_id,application_id,interviewer_id,room_id,slot_id) VALUES ($1,$2,$3,$4,$5)',
      ['CF-2026-01', applicationId, 'int-content', 'R01', 'slot-0900']);
  }
  assert.equal(Number((await database.query('SELECT count(*) AS n FROM ' + table('schedule_assignments'))).rows[0].n), 2);
});

test('R1 seed derives the fixture calendar from APP_TODAY rather than fixed dates', async () => {
  await seedDatabase({ ...config, appToday: '2026-12-06T09:00:00+07:00' }, { schemaName });
  const campaign = (await rows('campaigns'))[0];
  assert.equal(campaign.opens_at.toISOString(), '2026-11-26T17:00:00.000Z');
  assert.equal(campaign.closes_at.toISOString(), '2026-12-07T11:00:00.000Z');
  assert.equal((await rows('slots'))[0].starts_at.toISOString(), '2026-12-08T02:00:00.000Z');
  assert.equal((await rows('workflow_state', 'campaign_id'))[0].current_at.toISOString(), '2026-12-06T02:00:00.000Z');
});
