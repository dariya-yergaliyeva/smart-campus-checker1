/**
 * Pure booking-rule evaluator.
 *
 * Times are minutes after midnight (0–1440).
 * Does not mutate the bookings array.
 *
 * @param {object} input
 * @param {number} input.start    - Candidate interval start (minutes after midnight).
 * @param {number} input.end      - Candidate interval end (minutes after midnight).
 * @param {number} input.now      - Current time (minutes after midnight).
 * @param {boolean} input.blocked - Whether the room is administratively blocked.
 * @param {Array<{start: number, end: number}>} input.bookings - Existing bookings.
 * @returns {boolean} true when the interval satisfies every booking rule.
 */
export function canBook({ start, end, now, blocked, bookings }) {
  // AC1 — 0 ≤ start < end ≤ 1440
  if (!(start >= 0 && end <= 1440 && start < end)) return false;

  // AC1 — start must be strictly after the current time
  if (!(start > now)) return false;

  // AC2 — reject bookings longer than 120 minutes
  if (end - start > 120) return false;

  // AC3 — reject when the room is blocked
  if (blocked) return false;

  // AC4 — reject overlap with any existing booking; touching endpoints allowed
  for (const b of bookings) {
    if (start < b.end && end > b.start) return false;
  }
  //bookings.push({ start, end });
  return true;
}
