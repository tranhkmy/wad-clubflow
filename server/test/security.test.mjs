import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import jwt from 'jsonwebtoken';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

let fixture;
let authenticate;
let requireRole;
let assertOwner;
before(async () => {
  // Missing shared middleware is a setup failure, not proven S4 enforcement RED.
  ({ authenticate, requireRole, assertOwner } = await import('../src/middleware/auth.mjs'));
  fixture = await createFixture({
    configureRoutes(app, config) {
      app.get('/__test__/executive', authenticate(config), requireRole('executive'), (req, res) => res.json(req.auth));
      app.get('/__test__/owner', authenticate(config), requireRole('applicant'), (req, res) => {
        assertOwner(req.auth, 'studentA', 'Application not found.');
        res.json({ owner: req.auth.userId });
      });
    },
  });
});
after(async () => { await fixture?.dispose(); });

async function tokenFor(id) {
  const account = demoAccounts.find((account) => account.id === id);
  const result = await fixture.login({ email: account.email, password: account.password });
  assert.equal(result.response.status, 200);
  return result.body.token;
}
async function get(route, token) {
  const response = await fetch(fixture.base + route, {
    headers: token === undefined ? {} : { Authorization: 'Bearer ' + token },
  });
  return { response, body: await response.json() };
}
async function executiveControl() {
  const token = await tokenFor('exec');
  const result = await get('/__test__/executive', token);
  assert.equal(result.response.status, 200);
  assert.deepEqual(result.body, { userId: 'exec', role: 'executive' });
  return token;
}
function unauthorized(result) {
  assert.equal(result.response.status, 401);
  assert.deepEqual(result.body, { error: { code: 'UNAUTHORIZED', message: 'Sign in to continue.', fields: {} } });
}

test('S4 auth middleware permits a verified principal and rejects absent or malformed bearer tokens', async () => {
  await executiveControl();
  for (const token of [undefined, '', 'not-a-jwt']) unauthorized(await get('/__test__/executive', token));
});

test('S4 JWT verification rejects tampered, unsigned, expired, wrong-key and wrong-algorithm tokens', async () => {
  const token = await executiveControl();
  const now = Math.floor(Date.now() / 1000);
  const [header, payload, signature] = token.split('.');
  const tampered = header + '.' + payload + '.' + (signature[0] === 'a' ? 'b' : 'a') + signature.slice(1);
  const unsigned = Buffer.from(JSON.stringify({ alg: 'none', typ: 'JWT' })).toString('base64url') + '.' +
    Buffer.from(JSON.stringify({ sub: 'exec', role: 'executive', iat: now, exp: now + 3600 })).toString('base64url') + '.';
  const expired = jwt.sign({ sub: 'exec', role: 'executive', iat: now - 3600, exp: now - 60 }, fixture.config.jwtSecret, { algorithm: 'HS256' });
  const wrongKey = jwt.sign({ sub: 'exec', role: 'executive' }, 'wrong-key-used-only-in-tests', { algorithm: 'HS256', expiresIn: '1h' });
  const wrongAlgorithm = jwt.sign({ sub: 'exec', role: 'executive' }, fixture.config.jwtSecret, { algorithm: 'HS384', expiresIn: '1h' });
  for (const invalid of [tampered, unsigned, expired, wrongKey, wrongAlgorithm]) unauthorized(await get('/__test__/executive', invalid));
  await executiveControl();
});

test('S4 JWT middleware rejects missing expiry, excessive lifetime, future issuance and unknown roles', async () => {
  await executiveControl();
  const now = Math.floor(Date.now() / 1000);
  const invalid = [
    jwt.sign({ sub: 'exec', role: 'executive' }, fixture.config.jwtSecret, { algorithm: 'HS256' }),
    jwt.sign({ sub: 'exec', role: 'executive' }, fixture.config.jwtSecret, { algorithm: 'HS256', expiresIn: '48h' }),
    jwt.sign({ sub: 'exec', role: 'executive', iat: now + 3600, exp: now + 7200 }, fixture.config.jwtSecret, { algorithm: 'HS256' }),
    jwt.sign({ sub: 'exec', role: 'administrator' }, fixture.config.jwtSecret, { algorithm: 'HS256', expiresIn: '1h' }),
  ];
  for (const token of invalid) unauthorized(await get('/__test__/executive', token));
});

test('S4 role middleware refuses applicants and interviewers despite caller-selected role query', async () => {
  await executiveControl();
  for (const id of ['studentA', 'int-content']) {
    const result = await get('/__test__/executive?role=executive', await tokenFor(id));
    assert.equal(result.response.status, 403);
    assert.deepEqual(result.body, { error: { code: 'FORBIDDEN', message: 'This action is not available for your role.', fields: {} } });
  }
});

test('S4 owner helper permits the verified owner and hides another applicants record', async () => {
  const owner = await get('/__test__/owner', await tokenFor('studentA'));
  assert.equal(owner.response.status, 200);
  assert.deepEqual(owner.body, { owner: 'studentA' });
  const other = await get('/__test__/owner', await tokenFor('studentB'));
  assert.equal(other.response.status, 404);
  assert.deepEqual(other.body, { error: { code: 'NOT_FOUND', message: 'Application not found.', fields: {} } });
  unauthorized(await get('/__test__/owner'));
  assert.throws(() => assertOwner(undefined, 'studentA'), (error) => error.status === 401);
});

test('S4 app without harness injection exposes no protected test routes', async () => {
  await executiveControl();
  const { createApp } = await import('../src/app.mjs');
  const { once } = await import('node:events');
  const app = createApp({ config: fixture.config, database: fixture.database, schemaName: fixture.schemaName });
  const listener = app.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  try {
    const response = await fetch('http://127.0.0.1:' + listener.address().port + '/__test__/executive');
    assert.equal(response.status, 404);
  } finally {
    listener.closeAllConnections();
    await new Promise((resolve, reject) => listener.close((error) => error ? reject(error) : resolve()));
  }
});
