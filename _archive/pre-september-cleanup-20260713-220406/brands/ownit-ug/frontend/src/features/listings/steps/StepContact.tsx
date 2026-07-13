import type { ListingState } from '../hooks/useCreateListing';

interface StepContactProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
  errors: Record<string, string>;
}

export function StepContact({ state, updateField, errors }: StepContactProps) {
  return (
    <div className="bg-white rounded-xl border p-5 space-y-4">
      <h2 className="font-semibold">Your Contact Details</h2>
      <div>
        <label className="text-xs text-slate-500 block mb-1">Your Name</label>
        <input
          type="text"
          value={state.agentName}
          onChange={e => updateField('agentName', e.target.value)}
          placeholder="Your full name"
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        />
      </div>
      <div>
        <label className="text-xs text-slate-500 block mb-1">WhatsApp Number *</label>
        <input
          type="text"
          value={state.agentPhone}
          onChange={e => updateField('agentPhone', e.target.value)}
          placeholder="256702346848"
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        />
        {errors.agentPhone && <p className="text-red-500 text-xs mt-1">{errors.agentPhone}</p>}
      </div>
      <p className="text-xs text-slate-400">
        This number will be used for lead notifications and verification.
      </p>
    </div>
  );
}
