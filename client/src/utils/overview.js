const distinctApplicants = (rows) => new Set(rows.map((row) => row.applicant.id)).size;
export function applicationOverview(rows) {
  if (!Array.isArray(rows)) return null;
  return {
    applications: rows.length,
    applicants: distinctApplicants(rows),
    awaitingReview: rows.filter((row) => row.status === 'submitted').length,
    shortlisted: rows.filter((row) => row.status === 'shortlisted').length,
  };
}
export function schedulingOverview(schedule, applications) {
  if (!schedule || !Array.isArray(schedule.assignments)) return null;
  const rows = schedule.assignments;
  const valid = rows.filter(
    (row) =>
      ['proposed', 'confirmed'].includes(row.status) &&
      row.slotId &&
      row.interviewer?.id &&
      row.room?.id,
  );
  const shortlisted = Array.isArray(applications)
    ? applications.filter((row) => row.status === 'shortlisted')
    : null;
  const assignedIds = new Set(valid.map((row) => row.applicationId));
  return {
    draftPlacements:
      schedule.state === 'draft' ? valid.filter((row) => row.status === 'proposed').length : 0,
    confirmedInterviews:
      schedule.state === 'confirmed' ? valid.filter((row) => row.status === 'confirmed').length : 0,
    unassigned: rows.filter((row) => row.status === 'unassigned').length,
    conflicts: rows.filter((row) => row.status === 'conflict').length,
    shortlisted: shortlisted?.length ?? null,
    covered: shortlisted ? shortlisted.filter((row) => assignedIds.has(row.id)).length : null,
    withoutSlot: shortlisted ? shortlisted.filter((row) => !assignedIds.has(row.id)).length : null,
  };
}
export function resultsOverview(data) {
  if (!Array.isArray(data?.applications)) return null;
  const rows = data.applications;
  const interviews = rows.filter((row) => row.interviewId);
  return {
    interviews: interviews.length,
    assessed: interviews.filter((row) => row.assessment).length,
    awaitingAssessment: interviews.filter((row) => !row.assessment).length,
    decisions: rows.filter((row) => ['pass', 'fail'].includes(row.decision)).length,
    applications: rows.length,
    publishedAt: data.publishedAt || null,
  };
}
export function interviewerOverview(rows) {
  if (!Array.isArray(rows)) return null;
  return {
    assigned: rows.length,
    applicants: distinctApplicants(rows),
    assessed: rows.filter((row) => row.assessment).length,
    awaitingAssessment: rows.filter((row) => !row.assessment).length,
  };
}
export function assessmentQueue(rows) {
  return (rows || [])
    .filter((row) => !row.assessment)
    .toSorted((a, b) => a.startsAt.localeCompare(b.startsAt) || a.id.localeCompare(b.id));
}
