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

export const MAX_DURATION_MINUTES = 120;

/**
 * User-facing feedback for a request longer than 120 minutes (Issue #1).
 * Returns null when the duration is within the limit.
 * Does not change any booking decision; canBook stays the single source of truth.
 */
export function durationTooLongMessage(start, end) {
  const duration = end - start;
  if (duration > MAX_DURATION_MINUTES) {
    return `Booking is too long: ${duration} minutes requested, maximum is ${MAX_DURATION_MINUTES} minutes.`;
  }
  return null;
}
