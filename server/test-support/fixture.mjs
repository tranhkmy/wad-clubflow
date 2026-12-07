import { randomBytes, randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { once } from 'node:events';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config/env.mjs';
import { createDatabase } from '../src/db/database.mjs';
import { createApp } from '../src/app.mjs';
import { seedDatabase } from '../db/seed.mjs';

export const demoAccounts = [
  {
    id: 'exec',
    name: 'Club Executive',
    role: 'executive',
    email: 'exec@clubflow.test',
    password: 'exec-demo',
  },
  {
    id: 'studentA',
    name: 'Student A',
    role: 'applicant',
    email: 'studenta@clubflow.test',
    password: 'studenta-demo',
  },
  {
    id: 'studentB',
    name: 'Student B',
    role: 'applicant',
    email: 'studentb@clubflow.test',
    password: 'studentb-demo',
  },
  {
    id: 'int-content',
    name: 'Content Interviewer',
    role: 'interviewer',
    email: 'int-content@clubflow.test',
    password: 'int-content-demo',
  },
  {
    id: 'int-comms',
    name: 'Communications Interviewer',
    role: 'interviewer',
    email: 'int-comms@clubflow.test',
    password: 'int-comms-demo',
  },
];

export async function createFixture({ configureRoutes } = {}) {
  const schemaName = 'cf_auth_' + randomUUID().replaceAll('-', '');
  assert.match(schemaName, /^cf_auth_[a-f0-9]{32}$/);
  const uploadDir = await mkdtemp(path.join(os.tmpdir(), 'clubflow-auth-'));
  const config = {
    ...loadConfig(),
    uploadDir,
    appToday: '2026-11-29T09:00:00+07:00',
    jwtSecret: randomBytes(48).toString('hex'),
  };
  const database = createDatabase(config);
  let server;
  let disposed = false;
  async function dispose() {
    if (disposed) return;
    disposed = true;
    try {
      if (server) {
        server.closeAllConnections();
        await new Promise((resolve, reject) =>
          server.close((error) => (error ? reject(error) : resolve())),
        );
      }
    } finally {
      try {
        await database.query('DROP SCHEMA IF EXISTS "' + schemaName + '" CASCADE');
      } finally {
        try {
          await database.close();
        } finally {
          assert.equal(path.dirname(path.resolve(uploadDir)), path.resolve(os.tmpdir()));
          assert.ok(path.basename(uploadDir).startsWith('clubflow-auth-'));
          await rm(uploadDir, { recursive: true, force: true });
        }
      }
    }
  }
  try {
    await seedDatabase(config, { schemaName });
    const app = createApp({
      config,
      database,
      schemaName,
      configureRoutes: configureRoutes
        ? (instance) => configureRoutes(instance, config)
        : undefined,
    });
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    async function login(body, { query = '', headers = {} } = {}) {
      const response = await fetch(base + '/api/auth/login' + query, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(body),
      });
      return { response, body: await response.json() };
    }
    return { config, database, schemaName, base, login, dispose };
  } catch (error) {
    await dispose();
    throw error;
  }
}
