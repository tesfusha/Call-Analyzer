// Accept local and international Ethiopian numbers, even with spaces or hyphens.
export function serviceMatches(query: string, ...values: (string | undefined)[]) {
  const term = query.trim().toLowerCase();
  if (!term) return true;
  const normalize = (text: string) => text.replace(/[()\s-]/g, '').replace(/^\+?251(?=[79])/, '0');
  const needle = normalize(term);
  return values.some(value => value && (
    value.toLowerCase().includes(term) ||
    (needle.length > 0 && normalize(value.toLowerCase()).includes(needle))
  ));
}
