import { validationError } from './errors.mjs';

export function validateLogin(body, query) {
  const fields = Object.create(null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    fields.body = 'Send a JSON object.';
  } else {
    for (const key of Object.keys(body)) {
      if (key !== 'email' && key !== 'password') fields[key] = 'This field is not supported.';
    }
    if (typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
      fields.email = 'Enter a valid email address.';
    }
    if (typeof body.password !== 'string' || body.password.length === 0) {
      fields.password = 'Enter your password.';
    }
  }
  for (const key of Object.keys(query ?? {}))
    fields['query.' + key] = 'Query parameters are not supported.';
  if (Object.keys(fields).length) throw validationError(fields);
  return { email: body.email.trim().toLowerCase(), password: body.password };
}

// JSON strings with NUL cannot be represented by PostgreSQL text. Reject before
// data access, including nested fields, without blocking valid textarea newlines.
export function rejectNulJson(req, _res, next) {
  const fields = Object.create(null);
  const pending = [{ value: req.body, path: '' }];
  while (pending.length) {
    const { value, path } = pending.pop();
    if (typeof value === 'string' && value.includes('\0')) {
      fields[path || 'body'] = 'Remove the invalid null character.';
    } else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        const childPath = path ? path + '.' + key : key;
        if (key.includes('\0')) fields.body = 'Use valid field names.';
        else pending.push({ value: child, path: childPath });
      }
    }
  }
  if (Object.keys(fields).length) return next(validationError(fields));
  next();
}
