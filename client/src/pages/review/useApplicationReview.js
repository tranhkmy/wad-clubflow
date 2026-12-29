import { useEffect, useMemo, useState } from 'react';

const PAGE_SIZE = 10;

// Exports the rows currently shown by the filters. Only the safe summary columns are included.

export function useApplicationReview({ applications, initialId }) {
  const [rows, setRows] = useState(applications ?? []);
  useEffect(() => setRows(applications ?? []), [applications]);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('submittedAt-asc');
  const [page, setPage] = useState(null);
  const [selectedId, setSelectedId] = useState(initialId ?? null);

  // Search runs over rows the API already returned, so each keystroke sends no request.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim().toLowerCase()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const counts = useMemo(
    () => ({
      total: rows.length,
      applicants: new Set(rows.map((row) => row.applicant.id)).size,
      submitted: rows.filter((row) => row.status === 'submitted').length,
      shortlisted: rows.filter((row) => row.status === 'shortlisted').length,
      rejected: rows.filter((row) => row.status === 'rejected').length,
    }),
    [rows],
  );

  const visible = useMemo(() => {
    const [key, direction] = sort.split('-');
    const sign = direction === 'desc' ? -1 : 1;
    const valueOf = (row) =>
      key === 'name'
        ? row.applicant.fullName
        : key === 'position'
          ? row.position.title
          : row.submittedAt;
    return rows
      .filter((row) => status === 'all' || row.status === status)
      .filter(
        (row) =>
          !search ||
          [row.id, row.applicant.fullName, row.position.title]
            .join(' ')
            .toLowerCase()
            .includes(search),
      )
      .sort((a, b) => String(valueOf(a)).localeCompare(String(valueOf(b))) * sign);
  }, [rows, search, status, sort]);

  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const initialIndex = visible.findIndex((row) => row.id === initialId);
  const currentPage = Math.min(
    page ?? Math.floor(Math.max(0, initialIndex) / PAGE_SIZE) + 1,
    pages,
  );
  const pageRows = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const selected = rows.find((row) => row.id === selectedId) ?? null;

  function onUpdated(updated) {
    setRows((current) =>
      current.map((row) => (row.id === updated.id ? { ...row, status: updated.status } : row)),
    );
  }

  return {
    rows,
    query,
    setQuery: (value) => {
      setPage(1);
      setQuery(value);
    },
    status,
    setStatus: (value) => {
      setPage(1);
      setStatus(value);
    },
    sort,
    setSort: (value) => {
      setPage(1);
      setSort(value);
    },
    setPage,
    selectedId,
    setSelectedId,
    counts,
    visible,
    pages,
    currentPage,
    pageRows,
    selected,
    onUpdated,
  };
}
