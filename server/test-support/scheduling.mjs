import assert from 'node:assert/strict';
import { createFixture } from './fixture.mjs';

export const campaign = '/api/campaigns/CF-2026-01';
export const schedule = campaign + '/schedule';
export const assignment = (applicationId, slotId, interviewerId, roomId) => ({
  applicationId,
  slotId,
  interviewerId,
  roomId,
});
export const adjacent = [
  assignment('A01', 'slot-0900', 'int-content', 'R01'),
  assignment('A02', 'slot-0920', 'int-comms', 'R01'),
];

export async function withScheduling(t) {
  const fixture = await createFixture();
  t.after(() => fixture.dispose());
  const signIn = async (email, password) => {
    const { response, body } = await fixture.login({ email, password });
    assert.equal(response.status, 200);
    return body.token;
  };
  const executive = await signIn('exec@clubflow.test', 'exec-demo');
  const applicant = await signIn('studenta@clubflow.test', 'studenta-demo');
  const interviewer = await signIn('int-content@clubflow.test', 'int-content-demo');
  const request = async (path, method = 'GET', body, token = executive) => {
    const response = await fetch(fixture.base + path, {
      method,
      headers: {
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  };
  async function shortlist(id) {
    assert.equal(
      (await request('/api/applications/' + id + '/review', 'PATCH', { status: 'shortlisted' }))
        .status,
      200,
    );
  }
  return { request, shortlist, executive, applicant, interviewer, fixture };
}
