export const fields = ['slotId', 'interviewerId', 'roomId'];
export const time = (value) => value?.slice(11, 16) ?? '';
export const empty = () => ({ slotId: '', interviewerId: '', roomId: '' });

export const assignmentIssue = (schedule, row) =>
  row.reason ||
  schedule.conflicts
    .filter((item) => item.applicationIds.includes(row.applicationId))
    .map((item) => item.message)
    .join(' ');

export function exportCsv(schedule) {
  const rows = [
    ['Application', 'Position', 'Start', 'End', 'Interviewer', 'Room', 'Status', 'Reason'],
    ...schedule.assignments.map((row) => [
      row.applicationId,
      row.position.title,
      row.startsAt,
      row.endsAt,
      row.interviewer?.name,
      row.room?.name,
      schedule.state === 'confirmed' ? 'confirmed' : row.status,
      assignmentIssue(schedule, row),
    ]),
  ];
  const quote = (value) => {
    const text = String(value ?? '');
    const plain = /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + plain.replaceAll('"', '""') + '"';
  };
  const url = URL.createObjectURL(
    new Blob([rows.map((row) => row.map(quote).join(',')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: `${schedule.campaignId}-schedule.csv`,
  });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
