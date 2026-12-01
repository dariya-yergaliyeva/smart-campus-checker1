import { useMemo, useState } from 'react';
import { Building2, Clock, CalendarDays, Search } from 'lucide-react';
import { canBook, durationTooLongMessage } from '@/lib/booking';
import { parseTime, formatTime } from '@/lib/time';
import { ROOM_FIXTURES } from '@/data/roomFixtures';
import { TimePicker } from '@/components/TimePicker';
import { Toggle } from '@/components/Toggle';
import { ResultBanner } from '@/components/ResultBanner';

export default function App() {
  const [startTime, setStartTime] = useState('11:00');
  const [endTime, setEndTime] = useState('11:30');
  const [roomBlocked, setRoomBlocked] = useState(ROOM_FIXTURES.blocked);
  const [availability, setAvailability] = useState<boolean | null>(null);
  const [startError, setStartError] = useState<string | undefined>();
  const [endError, setEndError] = useState<string | undefined>();

  const handleCheck = () => {
    const start = parseTime(startTime);
    const end = parseTime(endTime);

    let sErr: string | undefined;
    let eErr: string | undefined;

    if (Number.isNaN(start)) sErr = 'Enter a valid time (HH:MM).';
    if (Number.isNaN(end)) eErr = 'Enter a valid time (HH:MM).';
    setStartError(sErr);
    setEndError(eErr);
    if (sErr || eErr) {
      setAvailability(null);
      return;
    }
    setEndError(durationTooLongMessage(start, end) ?? undefined);
    setAvailability(
      canBook({
        start,
        end,
        now: ROOM_FIXTURES.now,
        blocked: roomBlocked,
        bookings: ROOM_FIXTURES.bookings,
      }),
    );
  };

  const bookingList = useMemo(
    () =>
      ROOM_FIXTURES.bookings.map((b, i) => (
        <span
          key={i}
          className="inline-flex items-center rounded-lg bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700"
        >
          {formatTime(b.start)}–{formatTime(b.end)}
        </span>
      )),
    [],
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Smart Campus Room Availability
            </h1>
            <p className="text-sm text-slate-500">
              Check whether a room is free for your desired time slot.
            </p>
          </div>
        </header>

        {/* Room context card */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-slate-400" />
              <span className="text-sm font-semibold text-slate-800">{ROOM_FIXTURES.roomName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-600">
                Current time: <strong>{formatTime(ROOM_FIXTURES.now)}</strong>
              </span>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-slate-400">
              Existing bookings
            </span>
            {bookingList}
          </div>
        </section>

        {/* Input form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 text-base font-semibold text-slate-800">
            Request a booking
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TimePicker
              label="Start time"
              value={startTime}
              onChange={setStartTime}
              error={startError}
            />
            <TimePicker
              label="End time"
              value={endTime}
              onChange={setEndTime}
              error={endError}
            />
          </div>

          <div className="mt-4">
            <Toggle
              label="Mark room as blocked"
              description="Simulates a maintenance hold or administrative block."
              checked={roomBlocked}
              onChange={setRoomBlocked}
            />
          </div>

          <button
            type="button"
            onClick={handleCheck}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 sm:w-auto"
          >
            <Search className="h-5 w-5" />
            Check Availability
          </button>
        </section>

        {/* Result */}
        <section className="mt-6">
          <ResultBanner availability={availability} />
        </section>

        {/* Rules reference */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
          <h3 className="mb-2 text-sm font-semibold text-slate-800">Booking rules</h3>
          <ul className="list-disc space-y-1 pl-5">
            <li>Start and end must fall within 00:00–24:00, with start before end.</li>
            <li>Start must be strictly after the current time (09:00).</li>
            <li>Maximum booking length is 120 minutes.</li>
            <li>The room cannot be booked while blocked.</li>
            <li>No overlap with existing bookings; touching endpoints are allowed.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
