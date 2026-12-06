import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const root = fileURLToPath(new URL('../../', import.meta.url));
function answers(name) {
  const text = fs.readFileSync(path.join(root, name), 'utf8');
  return [...text.matchAll(/```http\n([\s\S]*?)\n```/g)].map(m => m[1]).filter(b => b.startsWith('HTTP/') && b.includes('\n\n')).flatMap(b => {
    try { return [JSON.parse(b.split('\n\n').slice(1).join('\n\n'))]; } catch { return []; }
  });
}
const fixtures = {
  campaign: answers('docs/api/02-campaigns.md').find(v => v.campaign).campaign,
  applications: answers('docs/api/04-applications.md').find(v => v.applications).applications,
  created: answers('docs/api/04-applications.md').find(v => v.created === true).application,
  slots: answers('docs/api/03-interview-setup.md').find(v => v.setup).setup.slots,
  published: answers('docs/api/08-notifications.md').find(v => v.application).application,
  notifications: answers('docs/api/08-notifications.md').find(v => v.notifications).notifications,
};
const temp = path.join(root, 'client/.tmp');
fs.mkdirSync(temp, { recursive: true });
fs.mkdirSync(path.join(root, '.tmp'), { recursive: true });
fs.writeFileSync(path.join(temp, 'thuy-fixtures.json'), JSON.stringify(fixtures, null, 2)+'\n');
fs.copyFileSync(new URL('./harness/ThuyComponentHarness.jsx', import.meta.url), path.join(temp, 'thuy-preview.jsx'));
fs.copyFileSync(new URL('./harness/thuy-preview.html', import.meta.url), path.join(temp, 'thuy-preview.html'));
fs.writeFileSync(path.join(root, '.tmp/thuy-cv.pdf'), Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(1015, 32)]));
fs.writeFileSync(path.join(root, '.tmp/thuy-large.pdf'), Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(6*1024*1024, 32)]));
fs.writeFileSync(path.join(root, '.tmp/thuy-cv.txt'), 'not a pdf');
