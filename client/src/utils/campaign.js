let nextRow = 0;
const key = () => `local-row-${++nextRow}`;
export function localDateTime(value) {
  if (!value || Number.isNaN(new Date(value).getTime())) return '';
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date(value))
      .map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}
export function isoDateTime(value) {
  return value ? `${value}:00+07:00` : null;
}
export function newPosition() {
  return { _key: key(), id: null, title: '', quota: '', description: '', requirements: '' };
}
export function newDepartment() {
  return { _key: key(), id: null, name: '', positions: [] };
}
export function campaignDraft(campaign, club) {
  return {
    hostClubName: campaign?.hostClub?.name ?? club?.name ?? '',
    hostClubId: campaign?.hostClub?.id ?? club?.id ?? '',
    name: campaign?.name ?? '',
    description: campaign?.description ?? '',
    instructions: campaign?.instructions ?? '',
    opensAt: localDateTime(campaign?.opensAt),
    closesAt: localDateTime(campaign?.closesAt),
    departments: (campaign?.departments ?? []).map((d) => ({
      ...d,
      _key: key(),
      positions: (d.positions ?? []).map((p) => ({
        ...p,
        _key: key(),
        quota: p.quota == null ? '' : String(p.quota),
      })),
    })),
  };
}
// Retain persisted identities so applications and interviewer assignments keep their links.
export function blankCampaignDraft(campaign) {
  return campaignDraft({
    hostClub: { id: campaign.hostClub.id },
    departments: campaign.departments.map((department) => ({
      id: department.id,
      name: '',
      positions: department.positions.map(({ id }) => ({
        id,
        title: '',
        quota: '',
        description: '',
        requirements: '',
      })),
    })),
  });
}
export function campaignPayload(draft) {
  return {
    hostClubId: draft.hostClubId,
    hostClubName: draft.hostClubName.trim(),
    name: draft.name,
    description: draft.description,
    instructions: draft.instructions,
    opensAt: isoDateTime(draft.opensAt),
    closesAt: isoDateTime(draft.closesAt),
    departments: draft.departments.map((d) => ({
      id: d.id,
      name: d.name,
      positions: d.positions.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        requirements: p.requirements,
        quota: p.quota === '' ? null : Number(p.quota),
      })),
    })),
  };
}
export function validateCampaign(draft, publish = false) {
  const errors = {};
  if (!draft.hostClubName.trim()) errors.hostClubName = 'Enter a host club name.';
  if (!draft.hostClubId)
    errors.hostClubId = 'The host club is unavailable. Reload the campaign before saving.';
  for (const field of ['opensAt', 'closesAt']) {
    const value = draft[field];
    if (
      value &&
      (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) ||
        localDateTime(isoDateTime(value)) !== value)
    )
      errors[field] = 'Enter a valid date and time.';
  }
  if (
    draft.opensAt &&
    draft.closesAt &&
    !errors.opensAt &&
    !errors.closesAt &&
    Date.parse(isoDateTime(draft.opensAt)) >= Date.parse(isoDateTime(draft.closesAt))
  )
    errors.closesAt = 'Closing time must be after opening time.';
  if (publish) {
    for (const field of ['name', 'description', 'instructions'])
      if (!draft[field].trim()) errors[field] = `Enter the campaign ${field}.`;
    if (!draft.opensAt) errors.opensAt = 'Enter the opening date and time.';
    if (!draft.closesAt) errors.closesAt = 'Enter the closing date and time.';
    if (!draft.departments.length) errors.departments = 'Add at least one department.';
  }
  draft.departments.forEach((d, di) => {
    const prefix = `departments.${di}`;
    if (publish && !d.name.trim()) errors[`${prefix}.name`] = 'Enter the department name.';
    if (publish && !d.positions.length)
      errors[`${prefix}.positions`] = 'Add at least one position.';
    d.positions.forEach((p, pi) => {
      const path = `${prefix}.positions.${pi}`;
      if (publish)
        for (const field of ['title', 'description', 'requirements'])
          if (!p[field].trim()) errors[`${path}.${field}`] = `Enter the position ${field}.`;
      if (
        (publish || p.quota !== '') &&
        (!/^\d+$/.test(String(p.quota)) ||
          !Number.isSafeInteger(Number(p.quota)) ||
          Number(p.quota) < 1)
      )
        errors[`${path}.quota`] = 'Enter a positive whole-number quota.';
    });
  });
  return errors;
}
