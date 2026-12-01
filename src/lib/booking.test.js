import { describe, it, expect } from 'vitest';

import { canBook, durationTooLongMessage } from './booking.js';

import { ROOM_FIXTURES } from '@/data/roomFixtures';

const NOW = ROOM_FIXTURES.now;

function run({ start, end, blocked = ROOM_FIXTURES.blocked, bookings = ROOM_FIXTURES.bookings }) {
  return canBook({ start, end, now: NOW, blocked, bookings });
}

function snapshot(bookings) {
  return bookings.map((b) => ({ ...b }));
}

describe('canBook', () => {
  it('660–720: true (after booking, touches end, within 120 min)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 660, end: 720, bookings })).toBe(true);
    expect(bookings).toEqual(before);
  });

  it('539–570: false (start is in the past)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 539, end: 570, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('540–570: false (start not strictly after now)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 540, end: 570, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('720–720: false (start equals end)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 720, end: 720, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('750–720: false (start after end)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 750, end: 720, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('1380–1441: false (end exceeds 1440)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 1380, end: 1441, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('720–840: true (exactly 120 min, no overlap)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 720, end: 840, bookings })).toBe(true);
    expect(bookings).toEqual(before);
  });

  it('720–841: false (exceeds 120 min)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 720, end: 841, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('570–600: true (touches booking start, no overlap)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 570, end: 600, bookings })).toBe(true);
    expect(bookings).toEqual(before);
  });

  it('630–690: false (overlaps existing booking)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 630, end: 690, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('570–690: false (overlaps existing booking)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 570, end: 690, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('615–645: false (entirely inside existing booking)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 615, end: 645, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('600–660: false (identical to existing booking)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 600, end: 660, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('660–720 with blocked=true: false (room blocked overrides)', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(run({ start: 660, end: 720, blocked: true, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('630–690 with bookings=[]: true (no bookings to overlap)', () => {
    const bookings = [];
    const before = snapshot(bookings);
    expect(run({ start: 630, end: 690, bookings })).toBe(true);
    expect(bookings).toEqual(before);
  });

  it('keeps the frozen room fixtures unchanged', () => {
    const before = JSON.stringify(ROOM_FIXTURES);
    expect(Object.isFrozen(ROOM_FIXTURES)).toBe(true);
    expect(Object.isFrozen(ROOM_FIXTURES.bookings)).toBe(true);
    expect(run({ start: 660, end: 720 })).toBe(true);
    expect(JSON.stringify(ROOM_FIXTURES)).toBe(before);
  });
});

describe('durationTooLongMessage (Issue #2 regression)', () => {
  it('720-841 (121 min): message shown, canBook false, bookings untouched', () => {
    const bookings = [{ start: 600, end: 660 }];
    const before = snapshot(bookings);
    expect(durationTooLongMessage(720, 841)).toBe(
      'Booking is too long: 121 minutes requested, maximum is 120 minutes.'
    );
    expect(run({ start: 720, end: 841, bookings })).toBe(false);
    expect(bookings).toEqual(before);
  });

  it('720-840 (exactly 120 min): null', () => {
    expect(durationTooLongMessage(720, 840)).toBeNull();
  });

  it('720-720 (0 min): null, canBook false', () => {
    expect(durationTooLongMessage(720, 720)).toBeNull();
    expect(run({ start: 720, end: 720 })).toBe(false);
  });
});
