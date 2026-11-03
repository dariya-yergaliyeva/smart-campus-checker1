import { CheckCircle2, XCircle } from 'lucide-react';

interface ResultBannerProps {
  availability: boolean | null;
}

export function ResultBanner({ availability }: ResultBannerProps) {
  if (availability === null) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-4">
        <p className="text-sm text-slate-500">
          Enter a start and end time, then check availability.
        </p>
      </div>
    );
  }

  if (availability) {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
        <div>
          <p className="font-semibold text-emerald-800">Available</p>
          <p className="text-sm text-emerald-700">
            This time slot is free and satisfies all booking rules.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4"
    >
      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
      <div>
        <p className="font-semibold text-red-800">Unavailable</p>
        <p className="text-sm text-red-700">
          This time slot does not meet one or more booking rules.
        </p>
      </div>
    </div>
  );
}
