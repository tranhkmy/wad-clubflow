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
  for (const key of Object.keys(query ?? {})) fields['query.' + key] = 'Query parameters are not supported.';
  if (Object.keys(fields).length) throw validationError(fields);
  return { email: body.email.trim().toLowerCase(), password: body.password };
}
