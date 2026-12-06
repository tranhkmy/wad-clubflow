// Namespace selection is internal/test injection, never HTTP input.
export function schemaIdentifier(name = 'clubflow') {
  if (name !== 'clubflow' && !/^cf_(seed|auth)_[a-f0-9]{32}$/.test(name)) {
    throw new TypeError('Invalid database namespace.');
  }
  return '"' + name + '"';
}
