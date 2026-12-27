import { validationError } from '../shared/errors.mjs';

const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
export function parameterless(req) {
  const fields = Object.create(null);
  for (const key of Object.keys(req.query))
    fields['query.' + key] = 'Query parameters are not supported.';
  if (req.body !== undefined && (!object(req.body) || Object.keys(req.body).length))
    fields.body = 'This request has no body.';
  if (Object.keys(fields).length) throw validationError(fields);
}
export function validateDraft(body, query = {}, publishing = false) {
  const fields = Object.create(null);
  function row(value, keys, path, optional = []) {
    if (!object(value)) {
      fields[path || 'body'] = 'Send an object.';
      return false;
    }
    for (const key of Object.keys(value))
      if (!keys.includes(key) && !optional.includes(key))
        fields[path + key] = 'This field is not supported.';
    for (const key of keys)
      if (!Object.hasOwn(value, key)) fields[path + key] = 'This field is required.';
    return true;
  }
  function text(value, path, message) {
    if (typeof value !== 'string' || (publishing && !value.trim())) fields[path] = message;
  }
  function identity(value, path) {
    if (value !== null && (typeof value !== 'string' || !value.trim()))
      fields[path] = 'Use an existing ID or null for a new row.';
  }
  function date(value, path) {
    if (value === null && !publishing) return;
    const match =
      typeof value === 'string' &&
      /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(value);
    if (
      !match ||
      !Number.isFinite(Date.parse(value)) ||
      new Date(match[1] + 'T00:00:00Z').toISOString().slice(0, 10) !== match[1] ||
      Number(match[2]) > 23 ||
      Number(match[3]) > 59 ||
      Number(match[4]) > 59
    )
      fields[path] = 'Enter a valid date and time with an explicit offset.';
  }
  if (
    row(
      body,
      ['hostClubId', 'name', 'description', 'instructions', 'opensAt', 'closesAt', 'departments'],
      '',
      ['hostClubName'],
    )
  ) {
    if (
      Object.hasOwn(body, 'hostClubName') &&
      (typeof body.hostClubName !== 'string' || !body.hostClubName.trim())
    )
      fields.hostClubName = 'Enter a host club name.';
    text(body.hostClubId, 'hostClubId', 'Select an existing club.');
    for (const key of ['name', 'description', 'instructions'])
      text(
        body[key],
        key,
        key === 'name' ? 'Enter a campaign name.' : 'Enter campaign ' + key + '.',
      );
    date(body.opensAt, 'opensAt');
    date(body.closesAt, 'closesAt');
    if (
      !fields.opensAt &&
      !fields.closesAt &&
      body.opensAt !== null &&
      body.closesAt !== null &&
      Date.parse(body.opensAt) >= Date.parse(body.closesAt)
    )
      fields.closesAt = 'Closing time must be after opening time.';
    if (!Array.isArray(body.departments)) fields.departments = 'Send a department list.';
    else {
      if (publishing && !body.departments.length)
        fields.departments = 'Add at least one department.';
      const departments = new Set(),
        positions = new Set();
      body.departments.forEach((d, i) => {
        const path = 'departments.' + i + '.';
        if (!row(d, ['id', 'name', 'positions'], path)) return;
        identity(d.id, path + 'id');
        if (d.id !== null && departments.has(d.id))
          fields[path + 'id'] = 'Department IDs must be unique.';
        departments.add(d.id);
        text(d.name, path + 'name', 'Enter a department name.');
        if (!Array.isArray(d.positions)) fields[path + 'positions'] = 'Send a position list.';
        else {
          if (publishing && !d.positions.length)
            fields[path + 'positions'] = 'Add at least one position.';
          d.positions.forEach((p, j) => {
            const at = path + 'positions.' + j + '.';
            if (!row(p, ['id', 'title', 'quota', 'description', 'requirements'], at)) return;
            identity(p.id, at + 'id');
            if (p.id !== null && positions.has(p.id))
              fields[at + 'id'] = 'Position IDs must be unique.';
            positions.add(p.id);
            for (const key of ['title', 'description', 'requirements'])
              text(p[key], at + key, 'Enter position ' + key + '.');
            if (
              !(p.quota === null && !publishing) &&
              (!Number.isInteger(p.quota) || p.quota <= 0 || p.quota > 2147483647)
            )
              fields[at + 'quota'] = 'Enter a positive quota.';
          });
        }
      });
    }
  }
  for (const key of Object.keys(query))
    fields['query.' + key] = 'Query parameters are not supported.';
  if (Object.keys(fields).length) throw validationError(fields);
  return body;
}
