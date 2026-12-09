// API "GG-AA-YYYY" verir, <input type="date"> "YYYY-AA-GG" ister.

// "12-10-2026" → "2026-10-12"  (API → input)
export function apiToInputDate(date: string) {
  const [day, month, year] = date.split("-");
  return [year, month, day].join("-");
}

// "2026-10-12" → "12-10-2026"  (input → API)
export function inputToApiDate(date: string) {
  const [year, month, day] = date.split("-");
  return [day, month, year].join("-");
}

// "12-10-2026" → "12 Ekim 2026"
export function formatDate(date: string) {
  return new Date(apiToInputDate(date) + "T00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}