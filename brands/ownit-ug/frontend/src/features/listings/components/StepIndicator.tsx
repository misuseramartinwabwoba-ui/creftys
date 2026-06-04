interface Step {
  label: string;
  number: number;
}

interface StepIndicatorProps {
  steps: string[];
  current: number;
}

export default function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <div className="flex items-center mb-8 overflow-x-auto">
      {steps.map((label, idx) => (
        <div key={label} className="flex items-center flex-1 min-w-0">
          <div className="flex items-center">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
              idx < current ? 'bg-[#1A56DB] text-white' : 
              idx === current ? 'border-2 border-[#1A56DB] text-[#1A56DB]' : 'border-2 border-slate-300 text-slate-400'
            }`}>
              {idx < current ? '✓' : idx + 1}
            </span>
            <span className={`ml-2 text-sm font-medium hidden sm:block ${idx <= current ? 'text-[#1A56DB]' : 'text-slate-400'}`}>
              {label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div className="flex-1 mx-2">
              <div className={`h-0.5 ${idx < current ? 'bg-[#1A56DB]' : 'bg-slate-300'}`} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}