// Display aliases for the two demo accounts only. Keep API and session data intact.
const aliases = new Map([
  ['int-content', 'Interview A'],
  ['int-comms', 'Interview B'],
]);

export function displayName(person) {
  return aliases.get(person?.id) ?? person?.name;
}
