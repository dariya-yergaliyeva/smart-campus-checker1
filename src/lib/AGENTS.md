Project

Smart Campus room availability checker. One room, fictional bookings, fixed current time. User story: As a student, I want to check a room's availability so I can choose a valid booking time. The page only decides Available / Unavailable. It does not save bookings.

Structure
src/lib/canBook.ts - pure booking rule canBook(start, end, now, blocked, existing)
src/lib/booking.test.ts - Vitest regression tests (T01-T20)
RoomAvailabilityChecker component - the UI, rendered by src/App.tsx
Times are minutes after midnight (0-1440). Default fixture: now = 540, blocked = false, bookings = [{ start: 600, end: 660 }]
Accepted rules (AC1-AC6)
AC1: reject start >= end and past requests (start must be > now; 0 <= start, end <= 1440)
AC2: reject durations longer than 120 minutes (exactly 120 is allowed)
AC3: reject a blocked room
AC4: reject overlaps; bookings that only touch at endpoints are allowed (half-open intervals)
AC5: do not mutate booking data
AC6: keep clear result feedback on desktop and mobile
Commands
Install: npm install
Dev preview: npm run dev
Build: npm run build
Tests: npx vitest run
Engineering rules
Prefer pure functions and minimal changes.
Use at most 2 patterns, and only with a written reason. Zero patterns is a valid answer.
No Singleton, Factory or class hierarchies without a concrete need.
Use Adapter only if fixtures really have two different shapes. Use Strategy only if there are two real policies.
Do not mutate booking fixtures. Keep the responsive UI and the existing messages.
Forbidden scope changes
No backend, database, login or saved booking creation.
Do not change AC1-AC6 or the UI layout.
Do not weaken or delete existing test assertions.
Do not add new dependencies.
Verification
Run the existing tests and add focused regression tests.
Report changed files, the reason for each change and the real test output (command, passed/failed count).