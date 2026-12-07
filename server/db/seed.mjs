import { readFile, writeFile, mkdir, rename, rm, lstat, realpath } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createDatabase } from '../src/db/database.mjs';
import { ConfigurationError, loadConfig } from '../src/config/env.mjs';
import { hashPassword } from '../src/shared/passwords.mjs';
import { syntheticPdf } from './synthetic-pdf.mjs';

const sourceRoot = fileURLToPath(new URL('../src/', import.meta.url));
const campaignId = 'CF-2026-01';
const clubId = 'club-tech-media';
const accountFixtures = [
  ['exec', 'Club Executive', 'executive', 'exec@clubflow.test', 'exec-demo'],
  ['studentA', 'Student A', 'applicant', 'studenta@clubflow.test', 'studenta-demo'],
  ['studentB', 'Student B', 'applicant', 'studentb@clubflow.test', 'studentb-demo'],
  [
    'int-content',
    'Content Interviewer',
    'interviewer',
    'int-content@clubflow.test',
    'int-content-demo',
  ],
  [
    'int-comms',
    'Communications Interviewer',
    'interviewer',
    'int-comms@clubflow.test',
    'int-comms-demo',
  ],
];

function outsideSource(target) {
  const relative = path.relative(sourceRoot, target);
  if (
    relative === '' ||
    (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep))
  ) {
    throw new Error('Seed storage must be outside server/src.');
  }
}

function calendar(anchor) {
  const instant = new Date(anchor);
  if (!Number.isFinite(instant.getTime())) throw new Error('Invalid seed clock.');
  const local = new Date(instant.getTime() + 7 * 3600000);
  const day = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const date = (offset) => new Date(day + offset * 86400000).toISOString().slice(0, 10);
  const at = (offset, time) => date(offset) + 'T' + time + ':00+07:00';
  return { date, at };
}

async function existingDirectory(target) {
  try {
    const entry = await lstat(target);
    if (!entry.isDirectory() || entry.isSymbolicLink())
      throw new Error('Seed-owned storage is not a regular directory.');
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

// Optional namespace is restricted to harness-generated schemas. Normal seed
// always owns the clubflow schema; this is not an environment setting or API.
export async function seedDatabase(config, { schemaName = 'clubflow' } = {}) {
  if (schemaName !== 'clubflow' && !/^cf_(seed|auth)_[a-f0-9]{32}$/.test(schemaName)) {
    throw new Error('Invalid seed schema name.');
  }
  outsideSource(path.resolve(config.uploadDir));
  await mkdir(config.uploadDir, { recursive: true });
  const storageRoot = await realpath(config.uploadDir);
  outsideSource(storageRoot);
  const owned = path.join(storageRoot, 'clubflow');
  const suffix = randomUUID();
  const stage = path.join(storageRoot, '.clubflow-stage-' + suffix);
  const backup = path.join(storageRoot, '.clubflow-backup-' + suffix);
  const ownedChildren = new Set([owned, stage, backup]);
  async function removeOwned(target) {
    const resolved = path.resolve(target);
    if (path.dirname(resolved) !== storageRoot || !ownedChildren.has(resolved)) {
      throw new Error('Refusing cleanup outside the selected seed-owned directories.');
    }
    await rm(resolved, { recursive: true, force: true });
  }

  const database = createDatabase(config);
  let backedUp = false;
  let swapped = false;
  try {
    await mkdir(path.join(stage, 'seed'), { recursive: true });
    const pdfs = new Map();
    for (const id of ['A01', 'A02', 'A03']) {
      const bytes = syntheticPdf(id);
      pdfs.set(id, bytes);
      await writeFile(path.join(stage, 'seed', id + '.pdf'), bytes, { flag: 'wx' });
    }
    const users = [];
    for (const [id, name, role, email, password] of accountFixtures) {
      users.push({ id, name, role, email, hash: await hashPassword(password) });
    }
    const clock = calendar(config.appToday);
    const campaignMigration = await readFile(
      new URL('./migrations/002-campaign-order.sql', import.meta.url),
      'utf8',
    );
    const migration = await readFile(
      new URL('./migrations/001-foundation.sql', import.meta.url),
      'utf8',
    );

    try {
      await database.transaction(async (tx) => {
        await tx.query('SELECT pg_advisory_xact_lock(hashtext($1))', [
          'clubflow-seed:' + schemaName,
        ]);
        // Identifier is allowlisted above, never supplied by an HTTP request.
        await tx.query('CREATE SCHEMA IF NOT EXISTS "' + schemaName + '"');
        await tx.query('SET LOCAL search_path TO "' + schemaName + '"');
        await tx.query(
          'CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())',
        );
        const applied = await tx.query('SELECT version FROM schema_migrations WHERE version=$1', [
          '001-foundation',
        ]);
        if (!applied.rows.length) {
          await tx.query(migration);
          await tx.query('INSERT INTO schema_migrations (version) VALUES ($1)', ['001-foundation']);
        }
        const campaignApplied = await tx.query(
          'SELECT version FROM schema_migrations WHERE version=$1',
          ['002-campaign-order'],
        );
        if (!campaignApplied.rows.length) {
          await tx.query(campaignMigration);
          await tx.query('INSERT INTO schema_migrations (version) VALUES ($1)', [
            '002-campaign-order',
          ]);
        }
        // Explicit app tables only: no CASCADE into unrelated schemas/tables.
        await tx.query(
          'TRUNCATE notifications, result_publications, result_decisions, assessments, interviews, schedule_assignments, schedules, cvs, application_availability, applications, interviewer_availability, interviewer_positions, room_availability, selected_rooms, slots, interview_setups, positions, departments, campaigns, rooms, users, clubs, workflow_state, id_counters',
        );
        await tx.query('INSERT INTO clubs (id,name) VALUES ($1,$2)', [clubId, 'Tech & Media Club']);
        for (const user of users) {
          await tx.query(
            'INSERT INTO users (id,club_id,name,role,email,password_hash) VALUES ($1,$2,$3,$4,$5,$6)',
            [user.id, clubId, user.name, user.role, user.email, user.hash],
          );
        }
        await tx.query(
          'INSERT INTO campaigns (id,club_id,name,description,instructions,opens_at,closes_at,status,is_current) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)',
          [
            campaignId,
            clubId,
            'ClubFlow Recruitment 2026',
            'Recruiting members for Content, Communications and Design.',
            'Submit a PDF CV, a motivation statement and your available interview slots.',
            clock.at(-9, '00:00'),
            clock.at(1, '18:00'),
            'published',
            true,
          ],
        );
        for (const [slug, name, quota] of [
          ['content', 'Content', 3],
          ['communications', 'Communications', 3],
          ['design', 'Design', 2],
        ]) {
          await tx.query('INSERT INTO departments (id,campaign_id,name) VALUES ($1,$2,$3)', [
            'dept-' + slug,
            campaignId,
            name,
          ]);
          await tx.query(
            'INSERT INTO positions (id,campaign_id,department_id,title,quota,description,requirements) VALUES ($1,$2,$3,$4,$5,$6,$7)',
            [
              slug + '-member',
              campaignId,
              'dept-' + slug,
              name + ' Member',
              quota,
              'Contribute to club ' + slug + ' activities.',
              'Describe your relevant experience.',
            ],
          );
        }
        await tx.query(
          "UPDATE departments SET display_order=CASE id WHEN 'dept-content' THEN 0 WHEN 'dept-communications' THEN 1 ELSE 2 END",
        );
        await tx.query(
          'INSERT INTO interview_setups (campaign_id,interview_date,window_start,window_end,slot_duration_minutes) VALUES ($1,$2,$3,$4,$5)',
          [campaignId, clock.date(2), '09:00', '10:00', 20],
        );
        const slots = [
          ['slot-0900', '09:00', '09:20'],
          ['slot-0920', '09:20', '09:40'],
          ['slot-0940', '09:40', '10:00'],
        ];
        for (const [id, start, end] of slots) {
          await tx.query(
            'INSERT INTO slots (id,campaign_id,starts_at,ends_at) VALUES ($1,$2,$3,$4)',
            [id, campaignId, clock.at(2, start), clock.at(2, end)],
          );
        }
        for (const [id, name] of [
          ['R01', 'Room 1'],
          ['R02', 'Room 2'],
        ]) {
          await tx.query('INSERT INTO rooms (id,club_id,name) VALUES ($1,$2,$3)', [
            id,
            clubId,
            name,
          ]);
          await tx.query(
            'INSERT INTO selected_rooms (campaign_id,club_id,room_id) VALUES ($1,$2,$3)',
            [campaignId, clubId, id],
          );
          for (const [slot] of slots)
            await tx.query(
              'INSERT INTO room_availability (campaign_id,club_id,room_id,slot_id) VALUES ($1,$2,$3,$4)',
              [campaignId, clubId, id, slot],
            );
        }
        for (const [id, positions] of [
          ['int-content', ['content-member', 'design-member']],
          ['int-comms', ['communications-member']],
        ]) {
          for (const position of positions)
            await tx.query(
              'INSERT INTO interviewer_positions (campaign_id,club_id,interviewer_id,position_id) VALUES ($1,$2,$3,$4)',
              [campaignId, clubId, id, position],
            );
          for (const [slot] of slots)
            await tx.query(
              'INSERT INTO interviewer_availability (campaign_id,club_id,interviewer_id,slot_id) VALUES ($1,$2,$3,$4)',
              [campaignId, clubId, id, slot],
            );
        }
        const applications = [
          [
            'A01',
            'studentA',
            'content-member',
            'Student A',
            '24120001',
            'studenta@clubflow.test',
            clock.at(-1, '10:00'),
            'submitted',
            'Relevant writing experience.',
            'CV_StudentA_A01.pdf',
          ],
          [
            'A02',
            'studentA',
            'communications-member',
            'Student A',
            '24120001',
            'studenta@clubflow.test',
            clock.at(-1, '10:00'),
            'submitted',
            '',
            'CV_StudentA_A02.pdf',
          ],
          [
            'A03',
            'studentB',
            'design-member',
            'Student B',
            '24120002',
            'studentb@clubflow.test',
            config.appToday,
            'rejected',
            '',
            'CV_StudentB_A03.pdf',
          ],
        ];
        for (const [
          id,
          applicant,
          position,
          name,
          studentId,
          email,
          submittedAt,
          status,
          note,
          filename,
        ] of applications) {
          await tx.query(
            'INSERT INTO applications (id,campaign_id,applicant_id,position_id,full_name,student_id,email,motivation,submitted_at,status,reviewer_notes) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)',
            [
              id,
              campaignId,
              applicant,
              position,
              name,
              studentId,
              email,
              'I would like to contribute to the club through this position.',
              submittedAt,
              status,
              note,
            ],
          );
          for (const [slot] of slots.slice(0, 2))
            await tx.query(
              'INSERT INTO application_availability (campaign_id,application_id,slot_id) VALUES ($1,$2,$3)',
              [campaignId, id, slot],
            );
          await tx.query(
            'INSERT INTO cvs (id,application_id,file_name,mime_type,size_bytes,storage_key) VALUES ($1,$2,$3,$4,$5,$6)',
            [
              'cv-' + id,
              id,
              filename,
              'application/pdf',
              pdfs.get(id).length,
              'seed/' + id + '.pdf',
            ],
          );
        }
        await tx.query(
          'INSERT INTO workflow_state (campaign_id,current_at,phase) VALUES ($1,$2,$3)',
          [campaignId, config.appToday, 'open'],
        );
        for (const [name, next] of [
          ['application', 4],
          ['interview', 1],
          ['assessment', 1],
          ['notification', 1],
        ]) {
          await tx.query('INSERT INTO id_counters (name,next_value) VALUES ($1,$2)', [name, next]);
        }
        if (await existingDirectory(owned)) {
          await rename(owned, backup);
          backedUp = true;
        }
        await rename(stage, owned);
        swapped = true;
      });
    } catch (error) {
      // Restore the previous app-owned directory if DB work or COMMIT failed.
      if (swapped) await removeOwned(owned);
      if (backedUp) await rename(backup, owned);
      throw error;
    }
    if (backedUp) {
      // A stale private backup is preferable to undoing an already committed seed.
      try {
        await removeOwned(backup);
      } catch {
        console.error('Seed ready; an old app-owned backup needs local cleanup.');
      }
    }
    return { schemaName, accounts: 5, applications: 3, cvFiles: 3 };
  } finally {
    try {
      await removeOwned(stage);
    } finally {
      await database.close();
    }
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    await seedDatabase(loadConfig());
    console.log('ClubFlow seed ready (5 accounts, 3 applications, 3 CVs).');
  } catch (error) {
    console.error(
      error instanceof ConfigurationError
        ? error.message
        : 'Seed failed. Connection details are not printed.',
    );
    process.exitCode = 1;
  }
}
