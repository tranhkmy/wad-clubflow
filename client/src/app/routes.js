import { matchPath } from 'react-router-dom';

export const roleRoutes = {
  executive: [
    ['/exec', 'Overview'],
    ['/exec/campaigns/current', 'Campaign'],
    ['/exec/campaigns/current/interview-setup', 'Interview setup'],
    ['/exec/campaigns/current/applications', 'Review applications'],
    ['/exec/campaigns/current/schedule', 'Schedule'],
    ['/exec/campaigns/current/results', 'Results'],
    ['/exec/campaigns/history', 'Campaign history'],
  ],
  applicant: [
    ['/applications', 'My applications'],
    ['/applications/:applicationId', 'Application details'],
    ['/apply/:positionId', 'Apply'],
    ['/notifications', 'Notifications'],
  ],
  interviewer: [
    ['/interviewer', 'Overview'],
    ['/interviews', 'My interviews'],
    ['/interviewer/history', 'Campaign history'],
    ['/interviews/:interviewId', 'Interview details'],
  ],
};

export function allowedDestination(next, role) {
  if (
    !next?.startsWith('/') ||
    next.startsWith('//') ||
    [...next].some(
      (character) =>
        character === '\\' || character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
    )
  )
    return null;
  const url = new URL(next, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  const allowed = roleRoutes[role].some(([path]) => matchPath(path, url.pathname));
  return allowed ? url.pathname + url.search + url.hash : null;
}
