import assert from 'node:assert/strict';
import { syntheticPdf } from '../../server/db/synthetic-pdf.mjs';

const [target, mode, applicationId, ...extraArgs] = process.argv.slice(2);
assert(
  target &&
    extraArgs.length === 0 &&
    ((applicationId === undefined && (mode === undefined || mode === '--upload')) ||
      (mode === '--verify-uploaded' && applicationId === 'A04')),
  'Usage: node checks/deploy/smoke.mjs <frontend-origin> [--upload | --verify-uploaded A04]',
);
const url = new URL(target);
assert.equal(url.href, `${url.origin}/`, 'Pass an origin without a path or credentials.');
assert(
  url.protocol === 'https:' ||
    (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)),
  'HTTPS is required except for local verification.',
);

const { DEMO_EXEC_EMAIL: email, DEMO_EXEC_PASSWORD: password } = process.env;
assert(email && password, 'Set DEMO_EXEC_EMAIL and DEMO_EXEC_PASSWORD for the disposable demo.');
const { DEMO_APPLICANT_EMAIL: applicantEmail, DEMO_APPLICANT_PASSWORD: applicantPassword } =
  process.env;
if (mode) {
  assert(
    applicantEmail && applicantPassword,
    'Set DEMO_APPLICANT_EMAIL and DEMO_APPLICANT_PASSWORD for the disposable demo.',
  );
}

async function request(path, status, type, options) {
  const response = await fetch(new URL(path, url), {
    ...options,
    redirect: 'manual',
    signal: AbortSignal.timeout(15_000),
  });
  const method = options?.method ?? 'GET';
  const diagnostic = response.headers.get('x-vercel-error');
  assert.equal(response.status, status, `${method} ${path}${diagnostic ? ` (${diagnostic})` : ''}`);
  assert.equal(response.headers.get('content-type')?.split(';')[0], type, `${method} ${path}`);
  return response;
}

async function login(credentials, status) {
  return request('/api/auth/login', status, 'application/json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
}

const page = await request('/sign-in', 200, 'text/html');
assert.match(await page.text(), /<div id="root"><\/div>/);
const recruitment = await request('/recruitment', 200, 'text/html');
assert.match(await recruitment.text(), /<div id="root"><\/div>/);

const campaignResponse = await request('/api/campaigns/current', 200, 'application/json');
const { campaign } = await campaignResponse.json();
assert.equal(campaign?.id, 'CF-2026-01');
assert.equal(campaign.status, 'published');

const invalid = await login({ email: 'does-not-exist@example.invalid', password: 'incorrect' }, 401);
assert.deepEqual(await invalid.json(), {
  error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.', fields: {} },
});

const unknown = await request('/api/__deployment_smoke_missing__', 404, 'application/json');
assert.equal((await unknown.json()).error?.code, 'NOT_FOUND');

const valid = await login({ email, password }, 200);
assert.equal(valid.headers.get('cache-control'), 'no-store');
const { token, user } = await valid.json();
assert(typeof token === 'string' && token.split('.').length === 3, 'Expected a signed login token.');
assert.equal(user?.role, 'executive');

const cvPath = '/api/applications/A01/cv';
const unauthed = await request(cvPath, 401, 'application/json');
assert.equal((await unauthed.json()).error?.code, 'UNAUTHORIZED');
const cv = await request(cvPath, 200, 'application/pdf', {
  headers: { Authorization: `Bearer ${token}` },
});
assert.match(cv.headers.get('cache-control') ?? '', /\bno-store\b/);
assert.equal(Buffer.from(await cv.arrayBuffer()).subarray(0, 5).toString('ascii'), '%PDF-');

console.log(
  'PASS: sign-in and recruitment deep links, public campaign, login, API 404, and protected seeded CV.',
);

if (mode) {
  const applicant = await login({ email: applicantEmail, password: applicantPassword }, 200);
  assert.equal(applicant.headers.get('cache-control'), 'no-store');
  const { token: applicantToken, user: applicantUser } = await applicant.json();
  assert(typeof applicantToken === 'string' && applicantToken.split('.').length === 3);
  assert.equal(applicantUser?.role, 'applicant');
  assert.equal(applicantUser?.id, 'studentA');
  const headers = { Authorization: `Bearer ${applicantToken}` };
  const expectedId = applicationId ?? 'A04';
  const bytes = syntheticPdf(expectedId);
  const fileName = 'clubflow-deploy-smoke.pdf';

  if (mode === '--upload') {
    assert.equal(campaign.acceptingApplications, true, 'Upload requires an open demo campaign.');
    const form = new FormData();
    for (const [key, value] of Object.entries({
      positionId: 'design-member',
      fullName: 'Student A',
      studentId: '24120001',
      email: applicantEmail,
      motivation: 'Synthetic deployment smoke check.',
      availabilitySlotIds: '["slot-0900","slot-0920"]',
    })) {
      form.append(key, value);
    }
    form.append('cv', new Blob([bytes], { type: 'application/pdf' }), fileName);
    const response = await request(
      `/api/campaigns/${encodeURIComponent(campaign.id)}/applications`,
      201,
      'application/json',
      { method: 'POST', headers, body: form },
    );
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const { application, created } = await response.json();
    assert.equal(created, true);
    assert.equal(application?.id, expectedId);
  }

  const own = await request(`/api/applications/mine/${expectedId}`, 200, 'application/json', {
    headers,
  });
  const { application } = await own.json();
  assert.equal(application?.id, expectedId);
  assert.equal(application.campaignId, campaign.id);
  assert.equal(application.position?.id, 'design-member');
  assert.deepEqual(application.cv, {
    id: `cv-${expectedId}`,
    fileName,
    mimeType: 'application/pdf',
    sizeBytes: bytes.length,
  });
  const uploadedCv = await request(`/api/applications/${expectedId}/cv`, 200, 'application/pdf', {
    headers,
  });
  assert.match(uploadedCv.headers.get('cache-control') ?? '', /\bprivate\b/);
  assert.match(uploadedCv.headers.get('cache-control') ?? '', /\bno-store\b/);
  assert(Buffer.from(await uploadedCv.arrayBuffer()).equals(bytes), 'Uploaded PDF bytes differ.');
  console.log(
    mode === '--upload'
      ? `PASS: uploaded and downloaded ${expectedId}. Restart the backend before running --verify-uploaded ${expectedId}.`
      : `PASS: ${expectedId} application and uploaded PDF bytes verified.`,
  );
}
