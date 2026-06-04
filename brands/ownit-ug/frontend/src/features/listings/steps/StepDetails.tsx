import type { ListingState } from '../hooks/useCreateListing';

interface StepDetailsProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
  errors: Record<string, string>;
}

const CURRENCIES = [
  { value: 'UGX', label: 'UGX' },
  { value: 'USD', label: 'USD' },
  { value: 'GBP', label: 'GBP' },
  { value: 'EUR', label: 'EUR' },
  { value: 'AED', label: 'AED' },
  { value: 'SAR', label: 'SAR' },
];

export function StepDetails({ state, updateField, errors }: StepDetailsProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold mb-3">Price</h2>
        <div className="flex gap-2">
          <div className="flex-1">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={state.priceUgx}
              onChange={e => {
                const val = e.target.value.replace(/\D/g, '');
                updateField('priceUgx', val);
              }}
              placeholder="e.g. 350000000"
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
            />
            {errors.priceUgx && <p className="text-red-500 text-xs mt-1">{errors.priceUgx}</p>}
          </div>
          <select
            value={state.currency}
            onChange={e => updateField('currency', e.target.value)}
            className="border rounded-lg px-3 py-2.5 text-sm bg-white"
          >
            {CURRENCIES.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border p-5">
        <div className="flex items-center gap-2 mb-3">
          <input
            type="checkbox"
            checked={state.instalments}
            onChange={e => updateField('instalments', e.target.checked)}
            className="rounded border-slate-300"
          />
          <label className="font-semibold text-sm">Offer Instalments</label>
          <span
            className="text-xs text-slate-400 cursor-help"
            title="Buyers can pay in instalments. You set the down payment percentage and the period."
          >
            ⓘ
          </span>
        </div>
        {state.instalments && (
          <div className="grid sm:grid-cols-2 gap-4 mt-2">
            <div>
              <label className="text-xs text-slate-500 block mb-1">Down Payment (%)</label>
              <input
                type="number"
                value={state.downPayment}
                onChange={e => updateField('downPayment', e.target.value)}
                placeholder="e.g. 30"
                className="w-full border rounded-lg px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1">Period (months)</label>
              <input
                type="number"
                value={state.instalmentPeriod}
                onChange={e => updateField('instalmentPeriod', e.target.value)}
                placeholder="e.g. 6"
                className="w-full border rounded-lg px-3 py-2.5 text-sm"
              />
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold mb-3">Description</h2>
        <textarea
          value={state.description}
          onChange={e => updateField('description', e.target.value)}
          rows={4}
          placeholder="Describe the property..."
          className="w-full border rounded-lg px-3 py-2.5 text-sm"
        />
      </div>
    </div>
  );
}