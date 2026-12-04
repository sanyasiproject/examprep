// Helpers for grouping practice questions into previous-year exam sittings
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Normalised sitting key from an exam tag, e.g. "CPO - 03 Oct 2023 - Shift 1" → "CPO - 3 Oct 2023 - Shift 1"
export function sittingKey(exam) {
  const parts = (exam || '').split(' - ').map(p => p.trim()).filter(Boolean);
  if (parts.length < 2) return null;
  const m = parts[1].match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return null;
  const month = MONTHS.find(mo => m[2].toLowerCase().startsWith(mo.toLowerCase()));
  if (!month) return null;
  const date = `${Number(m[1])} ${month} ${m[3]}`;
  const shift = parts.slice(2).join(' - ').replace(/shift\s*-?\s*/i, 'Shift ');
  return [parts[0], date, shift].filter(Boolean).join(' - ');
}

// { family, date, shift, time } from a sitting key, for grouping and sorting
export function sittingParts(key) {
  const [family, date, shift = ''] = key.split(' - ');
  return { family, date, shift, time: Date.parse(date) || 0 };
}
