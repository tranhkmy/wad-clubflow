import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { campaignDraft, campaignPayload, validateCampaign, localDateTime } from '../../client/src/features/campaign/campaignModel.js';
import { validateApplication, applicationFormData, existingApplication, wordCount } from '../../client/src/features/applicant/applicationModel.js';
const markdown = readFileSync(new URL('../../docs/api/02-campaigns.md', import.meta.url), 'utf8');
const campaign = JSON.parse(markdown.match(/HTTP\/1\.1 200 OK\nContent-Type: application\/json\n\n([\s\S]*?)\n```/)[1]).campaign;
const valid = { fullName: 'Applicant', studentId: 'id', email: 'applicant@example.test', motivation: 'A motivation statement.', availabilitySlotIds: ['slot'] };
const slots = [{ id: 'slot' }];
const file = { name: 'cv.pdf', type: 'application/pdf', size: 1024 };

test('Draft can be incomplete; publish reports required fields and dynamic row errors', () => {
  const draft = campaignDraft(null, campaign.hostClub);
  assert.deepEqual(validateCampaign(draft), {});
  assert.ok(validateCampaign(draft, true).name);
  assert.ok(validateCampaign(draft, true).departments);
  draft.departments = [{ id: null, name: '', positions: [{ id: null, title: '', description: '', requirements: '', quota: '' }] }];
  const errors = validateCampaign(draft, true);
  assert.ok(errors['departments.0.name']);
  assert.ok(errors['departments.0.positions.0.quota']);
});
test('Reject reversed dates, impossible dates, fractional/zero quotas; accept contract data', () => {
  const draft = campaignDraft(campaign);
  assert.deepEqual(validateCampaign(draft, true), {});
  draft.closesAt = draft.opensAt;
  assert.ok(validateCampaign(draft).closesAt);
  draft.opensAt = '2026-02-30T09:00';
  assert.ok(validateCampaign(draft).opensAt);
  for (const quota of ['0', '1.5', '-1', '1e2']) {
    draft.departments[0].positions[0].quota = quota;
    assert.ok(validateCampaign(draft)['departments.0.positions.0.quota']);
  }
});
test('Serialize only editable fields, preserve IDs, omit local row keys, use explicit +07 timestamps', () => {
  const draft = campaignDraft(campaign);
  const payload = campaignPayload(draft);
  assert.equal(payload.departments[0].id, campaign.departments[0].id);
  assert.equal(payload.departments[0].positions[0].quota, campaign.departments[0].positions[0].quota);
  assert.ok(payload.opensAt.endsWith('+07:00'));
  assert.equal(localDateTime('2026-11-20T00:00:00Z'), '2026-11-20T07:00');
  assert.equal('_key' in payload.departments[0], false);
  assert.equal('status' in payload, false);
  assert.equal('scheduleConfirmed' in payload, false);
});
test('PDF metadata and 5 MB boundary are enforced before callback', () => {
  assert.deepEqual(validateApplication(valid, { ...file, size: 5 * 1024 * 1024 }, slots, 'position'), {});
  for (const bad of [null, { ...file, size: 0 }, { ...file, size: 5 * 1024 * 1024 + 1 }, { ...file, name: 'cv.txt' }, { ...file, type: 'text/plain' }]) assert.ok(validateApplication(valid, bad, slots, 'position').cv);
});
test('300 words accepted, 301 rejected, whitespace and availability validated', () => {
  const values = { ...valid, motivation: Array(300).fill('word').join(' \n\t') };
  assert.equal(wordCount(values.motivation), 300);
  assert.deepEqual(validateApplication(values, file, slots, 'position'), {});
  values.motivation += ' extra';
  assert.ok(validateApplication(values, file, slots, 'position').motivation);
  assert.ok(validateApplication({ ...valid, availabilitySlotIds: ['stale'] }, file, slots, 'position').availabilitySlotIds);
  assert.ok(validateApplication({ ...valid, availabilitySlotIds: ['slot', 'slot'] }, file, slots, 'position').availabilitySlotIds);
});
test('Duplicate identity uses campaign AND position; A01/A02 remain distinct', () => {
  const apps = [{ id: 'A01', campaignId: 'campaign', position: { id: 'content' } }, { id: 'A02', campaignId: 'campaign', position: { id: 'comms' } }];
  assert.equal(existingApplication(apps, 'campaign', 'content').id, 'A01');
  assert.equal(existingApplication(apps, 'campaign', 'comms').id, 'A02');
  assert.equal(existingApplication(apps, 'another', 'content'), null);
  assert.equal(existingApplication(apps, 'campaign', 'new'), null);
});
test('Multipart contains the file and contracted fields without client-selected identity/role', () => {
  const cv = new File(['%PDF-1.4\n'], 'cv.pdf', { type: 'application/pdf' });
  const data = applicationFormData(valid, cv, 'position');
  assert.deepEqual(JSON.parse(data.get('availabilitySlotIds')), ['slot']);
  assert.equal(data.get('positionId'), 'position');
  assert.equal(data.get('cv').name, 'cv.pdf');
  assert.equal(data.has('userId'), false);
  assert.equal(data.has('role'), false);
});
