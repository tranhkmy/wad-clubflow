import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { once } from 'node:events';

let loadConfig;
let createApp;

// Proposed interfaces for review before foundation implementation.
// Import failures here are setup failures, not meaningful S1/S2/S3 RED evidence.
before(async () => {
  ({ loadConfig } = await import('../src/config/env.mjs'));
  ({ createApp } = await import('../src/app.mjs'));
});

const fixtureEnv = () => ({
  PORT: '3001',
  DATABASE_URL: 'postgresql://localhost/clubflow_thuy_test',
  JWT_SECRET: 'foundation-test-key-used-only-in-tests-0123456789',
  APP_TODAY: '2026-11-29T09:00:00+07:00',
  UPLOAD_DIR: './uploads/test',
});

const activeServers = new Set();
after(async () => {
  for (const server of activeServers) {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

async function serve() {
  const app = createApp({
    config: loadConfig(fixtureEnv()),
    // Test-only routes: the production listener must never supply this callback.
    configureRoutes(instance) {
      instance.post('/__test__/echo', (req, res) => res.json({ value: req.body.value }));
      instance.get('/__test__/failure', (_req, _res, next) => {
        next(new Error('internal-diagnostic-marker'));
      });
    },
  });
  const server = app.listen(0, '127.0.0.1');
  activeServers.add(server);
  await once(server, 'listening');
  return 'http://127.0.0.1:' + server.address().port;
}

function assertError(body, code, message) {
  assert.deepEqual(Object.keys(body), ['error']);
  assert.deepEqual(Object.keys(body.error).sort(), ['code', 'fields', 'message']);
  assert.equal(body.error.code, code);
  assert.equal(body.error.message, message);
  assert.ok(body.error.fields && typeof body.error.fields === 'object');
  assert.equal(Array.isArray(body.error.fields), false);
}

test('S2 configuration accepts an explicit secret and refuses absent or blank JWT_SECRET', () => {
  const valid = loadConfig(fixtureEnv());
  assert.equal(valid.port, 3001);
  assert.equal(valid.jwtSecret, fixtureEnv().JWT_SECRET);
  for (const secret of [undefined, '', '   ']) {
    const env = fixtureEnv();
    if (secret === undefined) delete env.JWT_SECRET;
    else env.JWT_SECRET = secret;
    assert.throws(() => loadConfig(env), /JWT_SECRET/);
  }
});

test('S1 foundation parses valid JSON and returns field errors for malformed JSON', async () => {
  const base = await serve();
  const permitted = await fetch(base + '/__test__/echo', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ value: 'positive control' }),
  });
  assert.equal(permitted.status, 200);
  assert.deepEqual(await permitted.json(), { value: 'positive control' });

  const refused = await fetch(base + '/__test__/echo', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"value":',
  });
  assert.equal(refused.status, 400);
  const body = await refused.json();
  assertError(body, 'VALIDATION_ERROR', 'Correct the highlighted fields.');
  assert.ok(Object.values(body.error.fields).some((value) => typeof value === 'string' && value.length > 0));
});

test('S2 HTTP errors hide internal diagnostics and use the contract envelope', async () => {
  const base = await serve();
  const permitted = await fetch(base + '/__test__/echo', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"value":"ok"}',
  });
  assert.equal(permitted.status, 200);
  assert.deepEqual(await permitted.json(), { value: 'ok' });

  const missing = await fetch(base + '/api/unknown-resource');
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), {
    error: { code: 'NOT_FOUND', message: 'Resource not found.', fields: {} },
  });
  const failure = await fetch(base + '/__test__/failure');
  assert.equal(failure.status, 500);
  assert.deepEqual(await failure.json(), {
    error: { code: 'INTERNAL_ERROR', message: 'The request could not be completed. Try again.', fields: {} },
  });
});

test('S3 attacker Origin receives no wildcard or reflected CORS permission on a successful request', async () => {
  const base = await serve();
  const request = (headers) => fetch(base + '/__test__/echo', {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
    body: '{"value":"positive control"}',
  });
  const permitted = await request({});
  assert.equal(permitted.status, 200);
  assert.deepEqual(await permitted.json(), { value: 'positive control' });

  const attacker = await request({ Origin: 'http://attacker.example' });
  assert.equal(attacker.status, 200);
  assert.deepEqual(await attacker.json(), { value: 'positive control' });
  const origin = attacker.headers.get('access-control-allow-origin');
  assert.notEqual(origin, '*');
  assert.notEqual(origin, 'http://attacker.example');
});
