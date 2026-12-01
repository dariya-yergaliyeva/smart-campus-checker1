# Smart Campus Room Availability Checker

Course project (AI-Driven Software Engineering). One fictional room, fictional bookings, fixed current time (09:00).
The student enters a start and end time and the app answers Available / Unavailable. Nothing is saved.

## Acceptance criteria
- AC1: start is in the future (start > now), 0 ≤ start < end ≤ 1440
- AC2: duration ≤ 120 minutes
- AC3: blocked room is unavailable
- AC4: overlapping bookings are unavailable (touching endpoints allowed)
- AC5: booking data is never changed
- AC6: clear feedback on desktop and mobile

## Setup
Requires Node.js 18+.
```bash
npm install
npm run dev     # open the local preview
npm test        # run Vitest tests
```

## Structure
- `src/lib/booking.js` – pure booking rules (`canBook`)
- `src/lib/booking.test.js` – Vitest tests
- `src/data/roomFixtures.ts` – fictional room and bookings
- `src/App.tsx` – UI

## Workflow
Issue → branch → commit referencing the issue → pull request → human review → tests pass → merge. No direct pushes to `main`.
