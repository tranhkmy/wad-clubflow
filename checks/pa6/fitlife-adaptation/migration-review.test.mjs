import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { randomUUID } from 'node:crypto';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { loadConfig } from '../../../server/src/config/env.mjs';
import { createDatabase } from '../../../server/src/db/database.mjs';
import { migrateDatabase } from '../../../server/db/migrate.mjs';

const config = { ...loadConfig(), uploadDir: path.join(os.tmpdir(), 'clubflow-migration-no-files-' + randomUUID()) };
const database = createDatabase(config);
const schemas = [];
const namespace = () => { const name = 'cf_seed_' + randomUUID().replaceAll('-', ''); assert.match(name, /^cf_seed_[a-f0-9]{32}$/); schemas.push(name); return name; };
const table = (schema, name) => { assert.match(schema, /^cf_seed_[a-f0-9]{32}$/); assert.match(name, /^[a-z_]+$/); return `"${schema}"."${name}"`; };
after(async () => { try { for (const schema of schemas) await database.query('DROP SCHEMA IF EXISTS "' + schema + '" CASCADE'); } finally { await database.close(); } });
async function foundationOnly(schema) {
 const sql = await readFile(new URL('../../../server/db/migrations/001-foundation.sql', import.meta.url), 'utf8');
 await database.transaction(async tx => {
  await tx.query('CREATE SCHEMA "' + schema + '"'); await tx.query('SET LOCAL search_path TO "' + schema + '"');
  await tx.query(sql);await tx.query('CREATE TABLE schema_migrations(version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  await tx.query('INSERT INTO schema_migrations(version) VALUES ($1)', ['001-foundation']);
  await tx.query('INSERT INTO clubs(id,name) VALUES ($1,$2)', ['migration-sentinel','Existing club data']);
 });
}
async function column(schema, name) { const result = await database.query('SELECT 1 FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 AND column_name=$3', [schema,name,'display_order']);return result.rows.length; }

test('Fresh migration creates the existing schema without demo rows or upload files', async () => {
 const schema=namespace();assert.deepEqual(await migrateDatabase(config,{schemaName:schema}),{schemaName:schema,applied:['001-foundation','002-campaign-order']});
 for(const name of ['users','clubs','applications'])assert.equal((await database.query('SELECT count(*)::int AS count FROM '+table(schema,name))).rows[0].count,0);
 await assert.rejects(access(config.uploadDir),{code:'ENOENT'});
});
test('Repeat migration leaves existing data and recorded application times unchanged', async () => {
 const schema=namespace();await migrateDatabase(config,{schemaName:schema});
 await database.query('INSERT INTO '+table(schema,'clubs')+'(id,name) VALUES ($1,$2)',['migration-sentinel','Existing club data']);
 const before=(await database.query('SELECT version,applied_at FROM '+table(schema,'schema_migrations')+' ORDER BY version')).rows;
 assert.deepEqual((await migrateDatabase(config,{schemaName:schema})).applied,[]);
 assert.deepEqual((await database.query('SELECT version,applied_at FROM '+table(schema,'schema_migrations')+' ORDER BY version')).rows,before);
 assert.equal((await database.query('SELECT name FROM '+table(schema,'clubs'))).rows[0].name,'Existing club data');
});
test('An older database receives only migration 002 while retaining its existing club',async()=>{
 const schema=namespace();await foundationOnly(schema);assert.equal(await column(schema,'departments'),0);
 assert.deepEqual((await migrateDatabase(config,{schemaName:schema})).applied,['002-campaign-order']);
 assert.equal(await column(schema,'departments'),1);assert.equal(await column(schema,'positions'),1);
 assert.equal((await database.query('SELECT name FROM '+table(schema,'clubs'))).rows[0].name,'Existing club data');
});
test('A real SQL failure rolls back partial DDL and does not record the failed migration',async()=>{
 const schema=namespace();await foundationOnly(schema);
 await database.query('ALTER TABLE '+table(schema,'positions')+' ADD COLUMN display_order integer NOT NULL DEFAULT 0');
 await assert.rejects(migrateDatabase(config,{schemaName:schema}),{code:'42701'});
 assert.equal(await column(schema,'departments'),0);
 assert.equal((await database.query('SELECT count(*)::int AS count FROM '+table(schema,'schema_migrations')+' WHERE version=$1',['002-campaign-order'])).rows[0].count,0);
 assert.equal((await database.query('SELECT name FROM '+table(schema,'clubs'))).rows[0].name,'Existing club data');
});
test('Concurrent migration commands serialize and apply each existing version only once',async()=>{
 const schema=namespace();const results=await Promise.all([migrateDatabase(config,{schemaName:schema}),migrateDatabase(config,{schemaName:schema})]);
 assert.deepEqual(results.map(r=>r.applied.length).sort(),[0,2]);
 assert.equal((await database.query('SELECT count(*)::int AS count FROM '+table(schema,'schema_migrations'))).rows[0].count,2);
});
test('Invalid namespaces are rejected before a connection is opened',async()=>{
 await assert.rejects(migrateDatabase(null,{schemaName:'public; DROP SCHEMA clubflow'}),{message:'Invalid database namespace.'});
});
