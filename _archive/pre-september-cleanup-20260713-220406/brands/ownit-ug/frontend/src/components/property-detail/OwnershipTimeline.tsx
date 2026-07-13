import { Calendar, UserCheck } from 'lucide-react';

export const OwnershipTimeline = ({ parcels }: { parcels?: any[] }) => {
  const history = parcels?.[0]?.ownershipHistory;
  if (!history || history.length === 0) return null;
  return (
    <div className="bg-white rounded-xl border p-5">
      <h3 className="text-lg font-semibold flex items-center gap-2 mb-3"><Calendar className="w-5 h-5 text-primary-600" /> Ownership timeline</h3>
      <div className="space-y-3">
        {history.map((h, idx) => (
          <div key={idx} className="flex items-start gap-3 border-l-2 border-primary-200 pl-4 pb-3">
            <Calendar className="w-4 h-4 text-neutral-400 mt-0.5" />
            <div><p className="font-medium">{h.year}</p><p className="text-sm text-neutral-600">{h.owner} – {h.type}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-3 p-2 bg-neutral-50 rounded-lg text-xs text-neutral-600 flex justify-between">
        <span>Total transfers: {history.filter((h: any) => h.type !== 'Initial').length}</span>
        <span><UserCheck className="inline w-3 h-3" /> No disputes</span>
      </div>
    </div>
  );
};
