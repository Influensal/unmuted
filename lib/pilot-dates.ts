/* Date helpers for pilot pages and emails. Dates are plain "YYYY-MM-DD" days (the
   start Monday), handled in UTC so a server anywhere prints the same day. */

const M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const W = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function addDays(iso: string, n: number): Date {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d;
}

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
/** January 4 */
export const shortDate = (d: Date) => `${M[d.getUTCMonth()]} ${d.getUTCDate()}`;
/** Monday, January 4 */
export const longDate = (d: Date) => `${W[d.getUTCDay()]}, ${shortDate(d)}`;
/** Mon, January 4 */
export const weekdayDate = (d: Date) => `${W[d.getUTCDay()].slice(0, 3)}, ${shortDate(d)}`;
