interface Step {
  label: string;
  number: number;
}

interface StepIndicatorProps {
  steps: Step[];
  current: number;
}

export default function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center">
        {steps.map((step, idx) => (
          <li key={step.number} className={`flex items-center ${idx < steps.length - 1 ? 'flex-1' : ''}`}>
            <div className="flex items-center">
              <span
                className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold ${
                  step.number < current
                    ? 'bg-[#1A56DB] text-white'
                    : step.number === current
                    ? 'border-2 border-[#1A56DB] text-[#1A56DB]'
                    : 'border-2 border-slate-300 text-slate-400'
                }`}
              >
                {step.number < current ? '✓' : step.number}
              </span>
              <span
                className={`ml-2 text-sm font-medium hidden sm:block ${
                  step.number <= current ? 'text-[#1A56DB]' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex-1 mx-2">
                <div className={`h-0.5 ${step.number < current ? 'bg-[#1A56DB]' : 'bg-slate-300'}`} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}