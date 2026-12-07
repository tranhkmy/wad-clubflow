import busboy from 'busboy';
import { validationError } from '../../shared/errors.mjs';
export const MAX_CV_BYTES = 5242880;
const keys = ['positionId', 'fullName', 'studentId', 'email', 'motivation', 'availabilitySlotIds'];
export async function parseSubmission(req) {
  if (!/^multipart\/form-data(?:;|$)/i.test(req.get('Content-Type') ?? ''))
    throw validationError({ body: 'Send multipart form data.' });
  const fields = Object.create(null),
    errors = Object.create(null);
  let file;
  await new Promise((resolve, reject) => {
    let parser;
    try {
      parser = busboy({
        headers: req.headers,
        limits: { fileSize: MAX_CV_BYTES + 1, files: 1, fields: 16, parts: 18, fieldSize: 32768 },
      });
    } catch {
      reject(validationError({ body: 'Send valid multipart form data.' }));
      return;
    }
    let settled = false;
    const fail = () => {
      if (!settled) {
        settled = true;
        reject(validationError({ body: 'Send a complete multipart request.' }));
      }
    };
    const abort = () => {
      req.unpipe(parser);
      parser.destroy();
      fail();
    };
    req.once('aborted', abort);
    parser.on('error', fail);
    parser.on('field', (key, value, info) => {
      if (!keys.includes(key)) errors[key] = 'This field is not supported.';
      else if (Object.hasOwn(fields, key)) errors[key] = 'Send this field once.';
      else if (info.valueTruncated) errors[key] = 'Use a shorter value.';
      else fields[key] = value;
    });
    parser.on('file', (key, stream, info) => {
      const chunks = [];
      let length = 0;
      if (key !== 'cv') errors[key] = 'This file field is not supported.';
      stream.on('data', (chunk) => {
        length += chunk.length;
        if (length <= MAX_CV_BYTES) chunks.push(chunk);
      });
      stream.on('limit', () => {
        errors.cv = 'Upload a PDF no larger than 5 MB.';
      });
      stream.on('error', fail);
      stream.on('end', () => {
        if (length > MAX_CV_BYTES || stream.truncated)
          errors.cv = 'Upload a PDF no larger than 5 MB.';
        if (key === 'cv')
          file = {
            name: (info.filename || 'CV.pdf')
              .split('')
              .map((character) =>
                character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127 ? '_' : character,
              )
              .join(''),
            mime: 'application/pdf',
            bytes: Buffer.concat(chunks),
          };
      });
    });
    parser.on('filesLimit', () => {
      errors.cv = 'Upload exactly one PDF.';
    });
    for (const event of ['fieldsLimit', 'partsLimit'])
      parser.on(event, () => {
        errors.body = 'Too many form parts.';
      });
    parser.on('close', () => {
      req.removeListener('aborted', abort);
      if (!settled) {
        settled = true;
        resolve();
      }
    });
    req.pipe(parser);
  });
  for (const key of keys)
    if (typeof fields[key] !== 'string' || !fields[key].trim() || fields[key].includes('\0'))
      errors[key] = 'Enter a valid value.';
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    errors.email = 'Enter a valid email address.';
  if (fields.motivation?.trim().split(/\s+/).length > 300)
    errors.motivation = 'Use at most 300 words.';
  let slots;
  try {
    slots = JSON.parse(fields.availabilitySlotIds);
  } catch {
    errors.availabilitySlotIds = 'Select available campaign slots.';
  }
  if (
    !Array.isArray(slots) ||
    !slots.length ||
    slots.some((s) => typeof s !== 'string' || !s.trim() || s.includes('\0')) ||
    new Set(slots).size !== slots.length
  )
    errors.availabilitySlotIds = 'Select unique campaign slots.';
  if (
    !errors.cv &&
    (!file || file.bytes.length < 5 || file.bytes.subarray(0, 5).toString() !== '%PDF-')
  )
    errors.cv = 'Upload a PDF no larger than 5 MB.';
  if (Object.keys(errors).length) throw validationError(errors);
  return { ...fields, slots, file };
}
