/* ClubFlow PA2 — Interview Scheduling demo. Local/offline; no dependencies.
 * HTML includes the complete default timetable so it remains readable with JS off.
 */
(() => {
  'use strict';

  const CAMPAIGN = {
    id: 'CF-2026-01',
    name: 'ClubFlow Recruitment 2026',
    applicationClose: '2026-10-30',
    totalApplications: 8,
    rejectedApplications: 3,
    pendingApplications: 0,
    rooms: ['R101', 'R102', 'R103'],
    availabilityStart: '09:00',
    availabilityEnd: '12:00'
  };
  const INTERVIEWERS = {
    'Content Member': ['Hoàng Đức Long'],
    'Graphic Designer': ['Nguyễn Thu Trang'],
    'Event Coordinator': ['Phan Nhật Minh']
  };
  const applicants = [
    { id: 'A001', studentKey: 'Nguyễn Minh Anh', name: 'Nguyễn Minh Anh', position: 'Content Member', interviewer: 'Hoàng Đức Long', room: 'R101', time: '09:00' },
    { id: 'A002', studentKey: 'Trần Quốc Bảo', name: 'Trần Quốc Bảo', position: 'Graphic Designer', interviewer: 'Nguyễn Thu Trang', room: 'R102', time: '09:20' },
    { id: 'A003', studentKey: 'Lê Hoàng Nam', name: 'Lê Hoàng Nam', position: 'Event Coordinator', interviewer: 'Phan Nhật Minh', room: 'R103', time: '09:40' },
    { id: 'A004', studentKey: 'Phạm Ngọc Hà', name: 'Phạm Ngọc Hà', position: 'Content Member', interviewer: 'Hoàng Đức Long', room: 'R101', time: '10:00' },
    { id: 'A005', studentKey: 'Võ Thanh Tùng', name: 'Võ Thanh Tùng', position: 'Graphic Designer', interviewer: 'Nguyễn Thu Trang', room: 'R102', time: '10:20' }
  ];
  const defaultConfig = { date: '2026-11-10', start: '09:00', end: '12:00', duration: 20 };
  const storageKey = 'clubflow-pa2-CF-2026-01-schedule-v1';
  const $ = (selector) => document.querySelector(selector);
  const initialRows = () => applicants.map((person) => ({ ...person, reason: '' }));
  const state = { config: { ...defaultConfig }, rows: initialRows(), confirmed: false, isSaved: false };
  let selectedId = '';

  function minutes(time) {
    if (!time || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return NaN;
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  }
  function clock(minuteCount) {
    const hours = Math.floor(minuteCount / 60);
    const mins = minuteCount % 60;
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  }
  function shortDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
    const [year, month, day] = iso.split('-');
    return `${day} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(month) - 1]} ${year}`;
  }
  function overlaps(rowA, rowB, duration) {
    const a = minutes(rowA.time);
    const b = minutes(rowB.time);
    return Number.isFinite(a) && Number.isFinite(b) && a < b + duration && b < a + duration;
  }
  function addReason(map, id, message) {
    if (!map.has(id)) map.set(id, []);
    if (!map.get(id).includes(message)) map.get(id).push(message);
  }
  // Counts are derived from actual assignments, never stored separately.
  function evaluate() {
    const issues = new Map();
    const config = state.config;
    const minStart = minutes(config.start);
    const maxEnd = minutes(config.end);
    const resourceStart = minutes(CAMPAIGN.availabilityStart);
    const resourceEnd = minutes(CAMPAIGN.availabilityEnd);
    const scheduled = state.rows.filter((row) => row.time !== null);

    for (const row of scheduled) {
      const start = minutes(row.time);
      if (!Number.isFinite(start) || start < minStart || start + config.duration > maxEnd || start < resourceStart || start + config.duration > resourceEnd) {
        addReason(issues, row.id, 'Outside the chosen window or interviewer availability');
      }
      if (!INTERVIEWERS[row.position]?.includes(row.interviewer)) addReason(issues, row.id, 'Interviewer is not assigned to this position');
      if (!CAMPAIGN.rooms.includes(row.room)) addReason(issues, row.id, 'Room is not available');
    }

    const pairConflicts = [];
    for (let i = 0; i < scheduled.length; i++) {
      for (let j = i + 1; j < scheduled.length; j++) {
        const left = scheduled[i];
        const right = scheduled[j];
        if (!overlaps(left, right, config.duration)) continue;
        const reasons = [];
        if (left.studentKey === right.studentKey) reasons.push(`same applicant ${left.name}`);
        if (left.interviewer === right.interviewer) reasons.push(`interviewer ${left.interviewer}`);
        if (left.room === right.room) reasons.push(`room ${left.room}`);
        if (reasons.length === 0) continue;
        const detail = `${left.id} and ${right.id}: overlapping ${reasons.join(' and ')}`;
        pairConflicts.push(detail);
        addReason(issues, left.id, `Overlaps ${right.id}: ${reasons.join(' and ')}`);
        addReason(issues, right.id, `Overlaps ${left.id}: ${reasons.join(' and ')}`);
      }
    }

    const statusById = new Map();
    for (const row of state.rows) {
      const status = row.time === null ? 'Unassigned' : issues.has(row.id) ? 'Conflict' : state.confirmed ? 'Confirmed' : 'Proposed';
      statusById.set(row.id, { status, reason: row.time === null ? row.reason || 'No available assignment' : (issues.get(row.id) || []).join('; ') });
    }
    const counts = { shortlisted: state.rows.length, scheduled: scheduled.length, unassigned: state.rows.length - scheduled.length, conflict: [...statusById.values()].filter((item) => item.status === 'Conflict').length, confirmed: [...statusById.values()].filter((item) => item.status === 'Confirmed').length };
    counts.proposed = counts.scheduled - counts.conflict - counts.confirmed;
    return { counts, statusById, pairConflicts };
  }

  function element(tag, cssClass, textValue) {
    const el = document.createElement(tag);
    if (cssClass) el.className = cssClass;
    if (textValue !== undefined) el.textContent = textValue;
    return el;
  }
  function makeCell(label, child) {
    const td = document.createElement('td');
    td.dataset.label = label;
    if (typeof child === 'string') td.textContent = child;
    else if (child) td.append(child);
    return td;
  }
  function setMessage(message, isError = false) {
    const target = $('#feedback-message');
    target.textContent = message;
    target.style.color = isError ? '#991b1b' : 'var(--color-muted)';
  }
  function updateNotice(result) {
    const node = $('#schedule-notice');
    const title = $('#notice-title');
    const description = $('#notice-message');
    node.className = 'notice';
    if (state.confirmed) {
      node.classList.add('notice-success');
      title.textContent = 'Schedule confirmed — read-only';
      description.textContent = 'All five interviews are confirmed. Final candidate results are not announced by this action.';
    } else if (result.counts.conflict > 0 || result.counts.unassigned > 0) {
      node.classList.add('notice-warning');
      title.textContent = 'Action required before confirmation';
      const issues = result.pairConflicts.length ? ` ${result.pairConflicts.join('. ')}.` : '';
      description.textContent = `${result.counts.conflict} conflicting, ${result.counts.unassigned} unassigned application(s). Resolve these before approval.${issues}`;
    } else {
      node.classList.add('notice-info');
      title.textContent = 'Ready for review';
      description.textContent = 'All five shortlisted applications have proposed slots. Review the timetable before confirming.';
    }
  }
  function render() {
    const result = evaluate();
    const body = $('#schedule-body');
    const fragment = document.createDocumentFragment();

    for (const row of state.rows) {
      const { status, reason } = result.statusById.get(row.id);
      const tr = document.createElement('tr');
      tr.dataset.appId = row.id;
      const applicantBlock = element('span', 'applicant-block');
      applicantBlock.append(element('strong', '', row.name), element('small', '', row.id));
      tr.append(makeCell('Applicant / ID', applicantBlock));
      tr.append(makeCell('Position', row.position));
      const timeBlock = element('span', 'stack-field');
      timeBlock.append(element('span', '', row.time ? shortDate(state.config.date) : '—'), element('strong', '', row.time ? `${row.time}–${clock(minutes(row.time) + state.config.duration)}` : 'Not assigned'));
      tr.append(makeCell('Date & time', timeBlock));
      const panelBlock = element('span', 'stack-field');
      panelBlock.append(element('span', '', row.time ? row.interviewer : '—'), element('strong', '', row.time ? row.room : '—'));
      tr.append(makeCell('Interviewer & room', panelBlock));
      const statusContainer = element('div');
      statusContainer.append(element('span', `status-badge status-${status.toLowerCase()}`, status));
      if (reason) statusContainer.append(element('div', 'status-reason', reason));
      tr.append(makeCell('Status', statusContainer));
      const editButton = element('button', 'button button-small button-secondary', status === 'Unassigned' ? '+ Assign slot' : status === 'Conflict' ? 'Resolve' : state.confirmed ? 'View only' : 'Edit');
      editButton.type = 'button';
      editButton.disabled = state.confirmed;
      editButton.dataset.edit = row.id;
      tr.append(makeCell('Action', editButton));
      fragment.append(tr);
    }
    body.replaceChildren(fragment);
    $('#stat-shortlisted').textContent = String(result.counts.shortlisted);
    $('#stat-scheduled').textContent = String(result.counts.scheduled);
    $('#stat-unassigned').textContent = String(result.counts.unassigned);
    $('#stat-conflict').textContent = String(result.counts.conflict);
    $('#scheduled-detail').textContent = state.confirmed ? `${result.counts.confirmed} confirmed assignments` : `${result.counts.proposed} proposed assignments`;
    $('#table-count').textContent = `Showing all ${result.counts.shortlisted} shortlisted applications`;
    $('#table-status').textContent = state.confirmed ? `${result.counts.confirmed} Confirmed` : `${result.counts.proposed} Proposed · ${result.counts.conflict} Conflict · ${result.counts.unassigned} Unassigned`;
    const pill = $('#schedule-state');
    pill.textContent = state.confirmed ? 'Confirmed · read-only' : 'Draft schedule';
    pill.className = state.confirmed ? 'badge schedule-state state-confirmed' : 'badge schedule-state state-draft';
    updateNotice(result);
    $('#approval-helper').textContent = state.confirmed ? 'The confirmed schedule is read-only. Export remains available.' : 'Only a fully reviewed, conflict-free schedule can be confirmed. This does not publish final recruitment results.';
    const lock = ['#interview-date','#window-start','#window-end','#slot-duration','#generate-button','#save-button','#approve-button'];
    for (const selector of lock) $(selector).disabled = state.confirmed;
    $('#approve-button').textContent = state.confirmed ? 'Schedule confirmed' : 'Approve & confirm schedule';
    $('#export-button').disabled = false;
  }

  function readParameters() {
    return { date: $('#interview-date').value, start: $('#window-start').value, end: $('#window-end').value, duration: Number($('#slot-duration').value) };
  }
  function validateParameters(config) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(config.date) || config.date <= CAMPAIGN.applicationClose) return 'Interview date must be after applications close on 30 October 2026.';
    if (!Number.isFinite(minutes(config.start)) || !Number.isFinite(minutes(config.end))) return 'Select a valid start and end time.';
    if (minutes(config.start) < minutes(CAMPAIGN.availabilityStart) || minutes(config.end) > minutes(CAMPAIGN.availabilityEnd)) return 'Interviewers and rooms are available between 09:00 and 12:00 only.';
    if (minutes(config.start) >= minutes(config.end)) return 'End time must be later than start time.';
    if (![15,20,30].includes(config.duration)) return 'Interview duration must be 15, 20 or 30 minutes.';
    return '';
  }
  function paramsMatchCurrent() {
    const form = readParameters();
    return Object.keys(form).every((key) => state.config[key] === form[key]);
  }
  function availableCandidate(person, time, room, existing, config) {
    const proposal = { ...person, time, room };
    return !existing.some((other) => overlaps(proposal, other, config.duration) && (other.interviewer === proposal.interviewer || other.room === proposal.room || other.studentKey === proposal.studentKey));
  }
  function generate(event) {
    event.preventDefault();
    if (state.confirmed) return;
    const config = readParameters();
    const issue = validateParameters(config);
    if (issue) { setMessage(issue, true); return; }
    state.config = config;
    if (Object.keys(defaultConfig).every((key) => defaultConfig[key] === config[key])) {
      state.rows = initialRows();
    } else {
      const placements = [];
      state.rows = applicants.map((person) => {
        const preference = [person.room, ...CAMPAIGN.rooms.filter((room) => room !== person.room)];
        for (let start = minutes(config.start); start + config.duration <= minutes(config.end); start += config.duration) {
          const time = clock(start);
          const room = preference.find((item) => availableCandidate(person, time, item, placements, config));
          if (room) {
            const placed = { ...person, time, room, reason: '' };
            placements.push(placed);
            return placed;
          }
        }
        return { ...person, time: null, room: '', reason: 'No available common slot, interviewer and room within the selected window' };
      });
    }
    state.isSaved = false;
    render();
    const result = evaluate();
    setMessage(`Draft generated: ${result.counts.proposed} proposed, ${result.counts.unassigned} unassigned. Save changes to retain this draft for your browser session.`);
  }
  function openEdit(id) {
    if (state.confirmed) return;
    const row = state.rows.find((item) => item.id === id);
    if (!row) return;
    selectedId = id;
    $('#dialog-title').textContent = row.time ? 'Edit interview assignment' : 'Assign interview slot';
    $('#edit-applicant').textContent = `${row.id} · ${row.name} · ${row.position}`;
    $('#edit-start').value = row.time || state.config.start;
    const select = $('#edit-interviewer');
    select.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Select qualified interviewer';
    select.append(placeholder);
    for (const name of INTERVIEWERS[row.position] || []) {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      select.append(option);
    }
    select.value = row.interviewer;
    $('#edit-room').value = row.room || CAMPAIGN.rooms[0];
    $('#edit-hint').textContent = `Duration: ${state.config.duration} minutes. Available window: ${state.config.start}–${state.config.end} on ${shortDate(state.config.date)}. Overlaps are flagged and block approval.`;
    $('#edit-dialog').showModal();
  }
  function changeAssignment(event) {
    event.preventDefault();
    if (state.confirmed) return;
    const start = $('#edit-start').value;
    if (!Number.isFinite(minutes(start))) { setMessage('Choose a valid interview start time.', true); return; }
    const row = state.rows.find((item) => item.id === selectedId);
    if (!row) return;
    row.time = start;
    row.interviewer = $('#edit-interviewer').value;
    row.room = $('#edit-room').value;
    row.reason = '';
    state.isSaved = false;
    $('#edit-dialog').close();
    render();
    const outcome = evaluate().statusById.get(row.id);
    setMessage(outcome.status === 'Conflict' ? `${row.id} has a scheduling conflict: ${outcome.reason}. Resolve it before confirmation.` : `${row.id} updated. Remember to save the draft.`, outcome.status === 'Conflict');
  }
  function unassign() {
    if (state.confirmed) return;
    const row = state.rows.find((item) => item.id === selectedId);
    if (!row) return;
    row.time = null;
    row.room = '';
    row.reason = 'Manually unassigned; select + Assign slot to restore a valid interview';
    state.isSaved = false;
    $('#edit-dialog').close();
    render();
    setMessage(`${row.id} is Unassigned. Confirmation is blocked until the application receives a valid interview slot.`, true);
  }
  function persist() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ config: state.config, rows: state.rows, confirmed: state.confirmed }));
      return true;
    } catch (_error) { return false; }
  }
  function saveDraft() {
    if (state.confirmed) return;
    if (!paramsMatchCurrent()) { setMessage('Generate the draft after changing scheduling parameters, then save it.', true); return; }
    state.isSaved = persist();
    setMessage(state.isSaved ? 'Draft saved in this browser session. It is not stored on a server.' : 'Draft updated on screen, but browser storage is unavailable. Export a CSV if you need a copy.');
  }
  function csvText(value) {
    // Quoting prevents delimiter corruption; prefix potentially executable spreadsheet cells.
    let text = String(value ?? '');
    if (/^[=+@\-\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }
  function exportCsv() {
    const result = evaluate();
    const headers = ['Campaign ID','Application ID','Applicant','Position','Interview date','Start','End','Interviewer','Room','Status','Reason'];
    const lines = [headers.map(csvText).join(',')];
    for (const row of state.rows) {
      const info = result.statusById.get(row.id);
      const values = [CAMPAIGN.id,row.id,row.name,row.position,row.time ? state.config.date : '',row.time || '',row.time ? clock(minutes(row.time) + state.config.duration) : '',row.time ? row.interviewer : '',row.time ? row.room : '',info.status,info.reason];
      lines.push(values.map(csvText).join(','));
    }
    const blob = new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = `${CAMPAIGN.id}-interview-schedule.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('CSV timetable exported from the current on-screen schedule.');
  }
  function confirmationIssue() {
    if (!paramsMatchCurrent()) return 'Generate the draft after changing scheduling parameters.';
    const configIssue = validateParameters(state.config);
    if (configIssue) return configIssue;
    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    if (todayIso <= CAMPAIGN.applicationClose) return 'Applications have not closed yet. Approval is not allowed before 30 October 2026.';
    if (CAMPAIGN.pendingApplications !== 0) return 'Review all pending applications before confirming the timetable.';
    const result = evaluate();
    if (result.counts.unassigned > 0 || result.counts.conflict > 0 || result.counts.scheduled !== result.counts.shortlisted) return `Cannot confirm: ${result.counts.unassigned} unassigned and ${result.counts.conflict} conflicting applications. Resolve each issue first.`;
    return '';
  }
  function requestApproval() {
    if (state.confirmed) return;
    const problem = confirmationIssue();
    if (problem) { setMessage(problem, true); return; }
    $('#confirm-recap').textContent = `${state.rows.length} valid interviews · 0 conflicts · 0 unassigned · ${shortDate(state.config.date)}`;
    $('#confirm-dialog').showModal();
  }
  function confirmApproval() {
    const problem = confirmationIssue();
    if (problem) { $('#confirm-dialog').close(); setMessage(problem, true); return; }
    state.confirmed = true;
    persist();
    $('#confirm-dialog').close();
    render();
    setMessage('Schedule confirmed and locked for this browser session. This is a local prototype, not a server-side approval.');
  }
  function restore() {
    try {
      const json = sessionStorage.getItem(storageKey);
      if (!json) return;
      const previous = JSON.parse(json);
      if (!previous || !previous.config || !Array.isArray(previous.rows) || previous.rows.length !== applicants.length) return;
      if (validateParameters(previous.config)) return;
      if (previous.rows.some((row, index) => row.id !== applicants[index].id || row.position !== applicants[index].position || row.name !== applicants[index].name)) return;
      state.config = previous.config;
      state.rows = previous.rows;
      state.confirmed = previous.confirmed === true;
      $('#interview-date').value = state.config.date;
      $('#window-start').value = state.config.start;
      $('#window-end').value = state.config.end;
      $('#slot-duration').value = String(state.config.duration);
    } catch (_error) { /* Full static HTML remains available if browser storage is disabled. */ }
  }

  $('#parameters-form').addEventListener('submit', generate);
  $('#save-button').addEventListener('click', saveDraft);
  $('#export-button').addEventListener('click', exportCsv);
  $('#approve-button').addEventListener('click', requestApproval);
  $('#edit-form').addEventListener('submit', changeAssignment);
  $('#unassign-button').addEventListener('click', unassign);
  $('#close-dialog').addEventListener('click', () => $('#edit-dialog').close());
  $('#cancel-dialog').addEventListener('click', () => $('#edit-dialog').close());
  $('#close-confirm').addEventListener('click', () => $('#confirm-dialog').close());
  $('#cancel-confirm').addEventListener('click', () => $('#confirm-dialog').close());
  $('#final-confirm').addEventListener('click', confirmApproval);
  $('#schedule-body').addEventListener('click', (event) => {
    const target = event.target.closest('[data-edit]');
    if (target) openEdit(target.dataset.edit);
  });
  restore();
  render();
})();
