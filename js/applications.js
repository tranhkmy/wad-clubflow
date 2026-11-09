/* Screen 2 - Application Review. Progressive enhancement only.
   All applications, statuses and notes are already in applications.html.
   This script enables the controls, filters/sorts/pages the existing rows,
   updates statuses for this page view only (nothing is saved), and exports
   the visible rows as CSV generated in the browser. */
(function () {
  'use strict';

  var PAGE_SIZE = 5;
  var TOTAL = 8;

  var tbody = document.getElementById('applications-body');
  var detailsBox = document.getElementById('details');
  var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr[data-id]'));
  var details = Array.prototype.slice.call(detailsBox.querySelectorAll('article[data-id]'));

  var search = document.getElementById('search');
  var statusFilter = document.getElementById('status-filter');
  var sortSelect = document.getElementById('sort');
  var prevButton = document.getElementById('prev');
  var nextButton = document.getElementById('next');
  var pageInfo = document.getElementById('page-info');
  var exportButton = document.getElementById('export');
  var feedback = document.getElementById('feedback');
  var decisionButtons = Array.prototype.slice.call(document.querySelectorAll('button.decision'));
  var countShortlisted = document.getElementById('count-shortlisted');
  var countRejected = document.getElementById('count-rejected');
  var countPending = document.getElementById('count-pending');

  var page = 1;

  function findRow(id) {
    return rows.filter(function (r) { return r.dataset.id === id; })[0];
  }

  function findDetail(id) {
    return details.filter(function (d) { return d.dataset.id === id; })[0];
  }

  function statusClass(status) {
    return 'status ' + (status === 'Shortlisted' ? 'status-shortlisted' : 'status-rejected');
  }

  function setStatus(id, status) {
    var row = findRow(id);
    var detail = findDetail(id);
    row.dataset.status = status;
    detail.dataset.status = status;

    var rowStatus = row.querySelector('.row-status');
    rowStatus.textContent = status;
    rowStatus.className = statusClass(status) + ' row-status';

    var detailStatus = detail.querySelector('.detail-status');
    detailStatus.textContent = status;
    detailStatus.className = statusClass(status) + ' detail-status';
  }

  function updateCounts() {
    var shortlisted = 0;
    var rejected = 0;
    rows.forEach(function (r) {
      if (r.dataset.status === 'Shortlisted') { shortlisted += 1; }
      else if (r.dataset.status === 'Rejected') { rejected += 1; }
    });
    countShortlisted.textContent = String(shortlisted);
    countRejected.textContent = String(rejected);
    countPending.textContent = String(TOTAL - shortlisted - rejected);
    var continuation = document.querySelector('.continue-link');
    if (shortlisted === 0) {
      continuation.removeAttribute('href');
      continuation.setAttribute('role', 'link');
      continuation.setAttribute('aria-disabled', 'true');
      continuation.setAttribute('tabindex', '0');
      document.getElementById('scheduling-help').textContent = 'No Shortlisted applications. Shortlist at least one application before continuing.';
    } else {
      continuation.setAttribute('href', 'schedule.html');
      continuation.removeAttribute('role');
      continuation.removeAttribute('aria-disabled');
      continuation.removeAttribute('tabindex');
      document.getElementById('scheduling-help').textContent = 'Scheduling opens its independent sample scenario; page-only decisions are not transferred.';
    }
  }

  function visibleRows() {
    return rows.filter(function (r) { return !r.hidden; });
  }

  // Filter, sort, reorder and paginate the existing rows and detail blocks.
  function applyView() {
    var query = search.value.trim().toLowerCase();
    var filter = statusFilter.value;
    var sortKey = sortSelect.value;

    var matched = rows.filter(function (r) {
      var text = (r.dataset.id + ' ' + r.dataset.name).toLowerCase();
      var matchesQuery = query === '' || text.indexOf(query) !== -1;
      var matchesStatus = filter === 'All' || r.dataset.status === filter;
      return matchesQuery && matchesStatus;
    });

    matched.sort(function (a, b) {
      if (sortKey === 'Name') {
        return a.dataset.name.localeCompare(b.dataset.name, 'vi');
      }
      return a.dataset.id.localeCompare(b.dataset.id);
    });

    var unmatched = rows.filter(function (r) { return matched.indexOf(r) === -1; });
    var order = matched.concat(unmatched);
    order.forEach(function (r) {
      tbody.appendChild(r);
      detailsBox.appendChild(findDetail(r.dataset.id));
    });

    var pages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    if (page > pages) { page = pages; }
    if (page < 1) { page = 1; }

    var start = (page - 1) * PAGE_SIZE;
    var shown = matched.slice(start, start + PAGE_SIZE);

    rows.forEach(function (r) { r.hidden = shown.indexOf(r) === -1; });
    details.forEach(function (d) {
      d.hidden = !shown.some(function (r) { return r.dataset.id === d.dataset.id; });
    });

    if (matched.length === 0) {
      pageInfo.textContent = 'No applications match these filters.';
    } else {
      pageInfo.textContent = 'Page ' + page + ' of ' + pages + ' (' + matched.length + ' applications)';
    }
    prevButton.disabled = page <= 1;
    nextButton.disabled = page >= pages;
  }

  function resetAndApply() {
    page = 1;
    applyView();
  }

  function csvCell(value) {
    return '"' + String(value).replace(/"/g, '""') + '"';
  }

  function exportCsv() {
    var shown = visibleRows();
    var lines = ['ID,Applicant,Position,Status'];
    shown.forEach(function (r) {
      lines.push([r.dataset.id, r.dataset.name, r.dataset.position, r.dataset.status].map(csvCell).join(','));
    });
    var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'applications-CF-2026-01.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 0);
    feedback.textContent = 'Exported ' + shown.length + ' visible rows to CSV. The export is not saved on the server.';
  }

  // On load: enable controls and hide the "needs JavaScript" notes.
  function enable() {
    [search, statusFilter, sortSelect, prevButton, nextButton, exportButton]
      .forEach(function (el) { el.disabled = false; });
    decisionButtons.forEach(function (b) { b.disabled = false; });
    Array.prototype.slice.call(document.querySelectorAll('.js-note'))
      .forEach(function (n) { n.hidden = true; });
  }

  enable();

  search.addEventListener('input', resetAndApply);
  statusFilter.addEventListener('change', resetAndApply);
  sortSelect.addEventListener('change', resetAndApply);

  prevButton.addEventListener('click', function () {
    page -= 1;
    applyView();
  });
  nextButton.addEventListener('click', function () {
    page += 1;
    applyView();
  });

  exportButton.addEventListener('click', exportCsv);

  decisionButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var id = button.dataset.id;
      var status = button.dataset.decision;
      setStatus(id, status);
      updateCounts();
      applyView();
      feedback.textContent = id + ' set to ' + status + ' for this page view only. It is not saved.';
    });
  });

  updateCounts();
  applyView();
}());
