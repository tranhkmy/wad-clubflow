// Ignored test harness only. Synthetic callbacks are not a mock/API implementation.
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PublicCampaign, CampaignEditor } from '../src/features/campaign/index.js';
import { ApplicationForm, MyApplications, ApplicationDetail, ApplicantNotifications } from '../src/features/applicant/index.js';
import fixtures from './thuy-fixtures.json';
import '../src/styles/base.css';
const query = new URLSearchParams(location.search);
const screen = query.get('screen') || 'public';
const variant = query.get('variant') || 'normal';
const f = structuredClone(fixtures);
window.__calls = { save: [], publish: [], submit: [], open: [], retry: 0 };
window.__runtimeErrors = [];
window.addEventListener('error', e => window.__runtimeErrors.push(String(e.message)));
window.addEventListener('unhandledrejection', e => window.__runtimeErrors.push(String(e.reason)));
if (variant === 'long') {
  f.campaign.name += ' — Tuyển thành viên truyền thông, nội dung và thiết kế cho chiến dịch của câu lạc bộ';
  f.published.cv.fileName = 'CV_NguyenThiPhuongThaoHoangNgocAnh_Final_WithAVeryLongUnbrokenFileName2026.pdf';
}
f.published.reviewerNotes = 'PRIVATE_TEST_NOTE';
const state = ['loading', 'error'].includes(variant) ? variant : 'ready';
const empty = variant === 'empty';
const retry = () => { window.__calls.retry++; };
const common = { state, error: { error: { message: 'Temporary test failure.', fields: {} } }, onRetry: retry };
async function save(payload) {
  window.__calls.save.push(payload);
  if (variant === 'save-error') throw { error: { message: 'Draft not saved.', fields: { 'departments.0.positions.0.quota': 'Quota needs correction.' } } };
  const campaign = { ...f.campaign, ...payload, hostClub: f.campaign.hostClub, status: 'draft' };
  delete campaign.hostClubId;
  if (variant === 'pending') return new Promise(resolve => { window.__resolveSave = () => resolve({ campaign }); });
  return { campaign };
}
async function publish(id) {
  window.__calls.publish.push(id);
  if (variant === 'publish-error') throw { error: { message: 'Publication rejected.', fields: { name: 'Campaign name needs correction.' } } };
  return { campaign: { ...f.campaign, status: 'published' } };
}
async function submit(data) {
  const values = Object.fromEntries([...data.entries()].map(([key, value]) => [key, value instanceof File ? { name: value.name, size: value.size, type: value.type } : value]));
  window.__calls.submit.push(values);
  if (variant === 'submit-error') throw { error: { code: 'VALIDATION_ERROR', message: 'Application rejected.', fields: { motivation: 'Please revise your motivation.' } } };
  if (variant === 'closed-error') throw { error: { code: 'CAMPAIGN_CLOSED', message: 'This campaign is closed for applications.', fields: {} } };
  if (variant === 'pending') return new Promise(resolve => { window.__resolveSubmit = () => resolve({ application: f.created, created: true }); });
  return { application: f.created, created: true };
}
function Page() {
  useEffect(() => { window.__thuyReady = true; }, []);
  switch (screen) {
    case 'public': return <PublicCampaign {...common} campaign={empty ? null : f.campaign} />;
    case 'editor': return <CampaignEditor {...common} campaign={empty ? null : { ...f.campaign, status: 'draft', scheduleConfirmed: variant === 'confirmed' }} club={f.campaign.hostClub} onSave={save} onPublish={publish} />;
    case 'apply': return <ApplicationForm {...common} campaign={{ ...f.campaign, acceptingApplications: variant !== 'closed' }} position={f.campaign.departments[variant === 'duplicate' ? 0 : 2].positions[0]} existingApplications={f.applications} slots={empty ? [] : f.slots} slotsState={variant === 'slots-error' ? 'error' : 'ready'} slotsError={common.error} onRetrySlots={retry} onSubmit={submit} onOpenApplication={id => window.__calls.open.push(id)} />;
    case 'list': return <MyApplications {...common} applications={empty ? [] : f.applications} />;
    case 'detail': return <ApplicationDetail {...common} application={empty ? null : f.published} onOpenCv={async () => { window.__calls.open.push('cv'); }} />;
    case 'notifications': return <ApplicantNotifications {...common} notifications={empty ? [] : f.notifications.map(n => ({ ...n, message: 'Test publication notification for application ' + n.applicationId }))} />;
    default: return null;
  }
}
createRoot(document.getElementById('root')).render(<BrowserRouter><main><Page /></main></BrowserRouter>);
