import { useId, useMemo, useState } from 'react';

export function useMyApplicationsList({ applications = [] }) {
  const prefix = useId();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [campaign, setCampaign] = useState('');
  const campaigns = Array.from(new Map(applications.map((a) => [a.campaignId, a.campaignName])));
  const [page, setPage] = useState(0);
  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return applications.filter(
      (a) =>
        (!campaign || a.campaignId === campaign) &&
        (filter === 'all' || a.status === filter) &&
        (!query ||
          `${a.id} ${a.position.title} ${a.campaignName}`.toLocaleLowerCase().includes(query)),
    );
  }, [applications, filter, search, campaign]);
  const pages = Math.max(1, Math.ceil(filtered.length / 5));
  const currentPage = Math.min(page, pages - 1);
  const visible = filtered.slice(currentPage * 5, currentPage * 5 + 5);

  return {
    prefix,
    campaign,
    setCampaign,
    campaigns,
    search,
    setSearch,
    filter,
    setFilter,
    setPage,
    filtered,
    pages,
    currentPage,
    visible,
  };
}
