interface TimePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function TimePicker({ label, value, onChange, error }: TimePickerProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border px-4 py-2.5 text-base text-slate-900 transition
          focus:outline-none focus:ring-2 focus:ring-offset-0
          ${error
            ? 'border-red-300 bg-red-50 focus:ring-red-400'
            : 'border-slate-300 bg-white focus:ring-teal-400'}`}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
