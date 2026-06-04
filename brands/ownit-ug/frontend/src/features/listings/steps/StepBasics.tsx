import type { ListingState } from '../hooks/useCreateListing';

interface StepBasicsProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
  errors: Record<string, string>;
}

export function StepBasics({ state, updateField, errors }: StepBasicsProps) {
  return (
    <div className="space-y-4 bg-white rounded-xl border p-5">
      <h2 className="font-semibold">Basic Information</h2>

      <div>
        <label className="text-xs text-slate-500 block mb-1">Listing Intent</label>
        <select
          value={state.listingIntent}
          onChange={e => updateField('listingIntent', e.target.value)}
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        >
          <option value="SALE">For Sale</option>
          <option value="RENT">For Rent</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-slate-500 block mb-1">Property Type</label>
        <select
          value={state.type}
          onChange={e => updateField('type', e.target.value)}
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        >
          <option value="BUILDING">Building</option>
          <option value="LAND">Land</option>
          <option value="APARTMENT">Apartment</option>
        </select>
      </div>

      <div>
        <label className="text-xs text-slate-500 block mb-1">Title *</label>
        <input
          type="text"
          value={state.title}
          onChange={e => updateField('title', e.target.value)}
          placeholder="e.g. 4 Double-Room Units in Nansana"
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
      </div>
    </div>
  );
}