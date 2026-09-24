// Only allow http(s) and same-origin relative paths in href sinks.
// Anything else (javascript:, data:, etc.) collapses to a no-op '#'.
export const safeUrl = (u) => {
  if (typeof u !== 'string') return '#';
  const s = u.trim();
  if (!s) return '#';
  return /^(https?:\/\/|\/)/i.test(s) ? s : '#';
};