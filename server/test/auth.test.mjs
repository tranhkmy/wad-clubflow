import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import jwt from 'jsonwebtoken';
import { createFixture, demoAccounts } from '../test-support/fixture.mjs';

let fixture;
before(async () => { fixture = await createFixture(); });
after(async () => { await fixture?.dispose(); });

const credentials = (account) => ({ email: account.email, password: account.password });
async function positiveControl() {
  const result = await fixture.login(credentials(demoAccounts[1]));
  assert.equal(result.response.status, 200);
  return result;
}
function validation(result, field) {
  assert.equal(result.response.status, 400);
  assert.equal(result.body.error.code, 'VALIDATION_ERROR');
  assert.equal(result.body.error.message, 'Correct the highlighted fields.');
  assert.ok(Object.keys(result.body.error.fields).length > 0);
  if (field) assert.equal(typeof result.body.error.fields[field], 'string');
  assert.equal(Object.hasOwn(result.body, 'token'), false);
}

test('S2 all five demo accounts receive correctly signed short-lived JWTs using actual time', async () => {
  for (const account of demoAccounts) {
    const { response, body } = await fixture.login(credentials(account));
    assert.equal(response.status, 200);
    assert.deepEqual(Object.keys(body).sort(), ['token', 'user']);
    assert.deepEqual(body.user, { id: account.id, name: account.name, role: account.role, email: account.email });
    assert.equal(typeof body.token, 'string');
    const claims = jwt.verify(body.token, fixture.config.jwtSecret, { algorithms: ['HS256'] });
    assert.equal(jwt.decode(body.token, { complete: true }).header.alg, 'HS256');
    assert.equal(claims.sub, account.id);
    assert.equal(claims.role, account.role);
    assert.ok(Number.isInteger(claims.iat) && Number.isInteger(claims.exp));
    assert.ok(claims.exp > claims.iat && claims.exp - claims.iat <= 86400);
    assert.ok(Math.abs(claims.iat - Math.floor(Date.now() / 1000)) <= 5);
    assert.ok(claims.exp > Math.floor(Date.now() / 1000));
  }
});

test('S1 unknown-account and wrong-password refusals are identical after a successful login', async () => {
  await positiveControl();
  const expected = { error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.', fields: {} } };
  for (const body of [
    { email: 'unknown@clubflow.test', password: 'wrong-password' },
    { email: 'studenta@clubflow.test', password: 'wrong-password' },
  ]) {
    const result = await fixture.login(body);
    assert.equal(result.response.status, 401);
    assert.deepEqual(result.body, expected);
  }
});

test('S1 injection strings and operator objects cannot sign in or alter the account table', async () => {
  await positiveControl();
  for (const body of [
    { email: "' OR '1'='1", password: 'anything' },
    { email: 'studenta@clubflow.test', password: "' OR '1'='1" },
    { email: 'studenta@clubflow.test', password: "'; DROP TABLE users; --" },
    { email: { $ne: null }, password: 'anything' },
    { email: 'studenta@clubflow.test', password: { $ne: null } },
  ]) {
    const result = await fixture.login(body);
    assert.ok([400, 401].includes(result.response.status));
    assert.equal(Object.hasOwn(result.body, 'token'), false);
  }
  const count = await fixture.database.query('SELECT count(*) AS n FROM "' + fixture.schemaName + '".users');
  assert.equal(Number(count.rows[0].n), 5);
  await positiveControl();
});

test('S1 login validates body fields and rejects caller-selected roles, identity and query input', async () => {
  await positiveControl();
  for (const [body, field] of [
    [{ password: 'x' }, 'email'], [{ email: 'studenta@clubflow.test' }, 'password'],
    [{ email: 'invalid', password: 'x' }, 'email'],
    [{ email: 'studenta@clubflow.test', password: '' }, 'password'],
    [{ ...credentials(demoAccounts[1]), role: 'executive' }, 'role'],
    [{ ...credentials(demoAccounts[1]), userId: 'exec' }, 'userId'],
  ]) validation(await fixture.login(body), field);
  validation(await fixture.login(credentials(demoAccounts[1]), { query: '?role=executive' }));
});

test('S1 login returns contract field errors for malformed JSON without losing the allowed control', async () => {
  await positiveControl();
  const response = await fetch(fixture.base + '/api/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"email":',
  });
  validation({ response, body: await response.json() }, 'body');
  await positiveControl();
});

test('S3 real login succeeds without granting an attacker Origin wildcard or reflected access', async () => {
  await positiveControl();
  const result = await fixture.login(credentials(demoAccounts[1]), { headers: { Origin: 'http://attacker.example' } });
  assert.equal(result.response.status, 200);
  assert.notEqual(result.response.headers.get('access-control-allow-origin'), '*');
  assert.notEqual(result.response.headers.get('access-control-allow-origin'), 'http://attacker.example');
});
