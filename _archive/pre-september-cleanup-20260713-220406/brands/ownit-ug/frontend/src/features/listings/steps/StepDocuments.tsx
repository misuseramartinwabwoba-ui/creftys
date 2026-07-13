import { useState } from 'react';
import { Upload, File, X } from 'lucide-react';
import type { ListingState } from '../hooks/useCreateListing';

const DOCUMENT_LABELS: Record<string, string> = {
  land_title: 'Land Title',
  sale_agreement: 'Sale Agreement',
  lease_agreement: 'Lease Agreement',
  survey_plan: 'Survey Plan',
  mutation_form: 'Mutation Form',
  site_plan: 'Site Plan',
  broker_authority: 'Broker Authority Letter',
  national_id: 'National ID',
  tax_receipt: 'Tax Receipt',
  building_approval: 'Building Approval',
  other: 'Other',
};

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const MAX_FILES = 10;
const MAX_SIZE_MB = 10;

interface StepDocumentsProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
}

export function StepDocuments({ state, updateField }: StepDocumentsProps) {
  const [selectedCategory, setSelectedCategory] = useState('land_title');

  const handleAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      alert(`Only ${ALLOWED_EXTENSIONS.join(', ')} files accepted`);
      e.target.value = '';
      return;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(`File exceeds ${MAX_SIZE_MB}MB`);
      e.target.value = '';
      return;
    }

    if (state.documents.length >= MAX_FILES) {
      alert(`Maximum ${MAX_FILES} documents allowed`);
      e.target.value = '';
      return;
    }

    updateField('documents', [...state.documents, file]);
    updateField('docLabels', [...(state.docLabels || []), selectedCategory]);
    e.target.value = '';
  };

  const handleRemove = (index: number) => {
    updateField('documents', state.documents.filter((_, i) => i !== index));
    updateField('docLabels', (state.docLabels || []).filter((_, i) => i !== index));
  };

  const categories = Object.entries(DOCUMENT_LABELS);

  return (
    <div className="bg-white rounded-xl border p-5">
      <h2 className="font-semibold mb-3">Documents (optional, max {MAX_FILES})</h2>
      <p className="text-sm text-slate-500 mb-4">
        Attach land titles, agreements, or permits. Required for Gold Crane & Investment Grade listings.
      </p>

      <div className="flex gap-2 mb-4">
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="border rounded-lg px-3 py-2.5 text-sm bg-white"
        >
          {categories.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 px-4 py-2 bg-[#1A56DB] text-white rounded-lg text-sm cursor-pointer hover:bg-blue-700 transition">
          <Upload className="w-4 h-4" /> Add File
          <input
            type="file"
            accept={ALLOWED_EXTENSIONS.join(',')}
            className="hidden"
            onChange={handleAdd}
          />
        </label>
      </div>

      {state.documents.length > 0 && (
        <ul className="space-y-2">
          {state.documents.map((file, i) => (
            <li key={i} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <File className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-slate-400">{DOCUMENT_LABELS[state.docLabels?.[i]] || 'Other'}</p>
                </div>
              </div>
              <button onClick={() => handleRemove(i)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}