export interface Booking {
  start: number;
  end: number;
}

export const ROOM_FIXTURES = Object.freeze({
  roomName: 'Engineering Hall — Room 204',
  now: 540,
  blocked: false,
  bookings: Object.freeze([
    Object.freeze({ start: 600, end: 660 }),
  ]),
});
