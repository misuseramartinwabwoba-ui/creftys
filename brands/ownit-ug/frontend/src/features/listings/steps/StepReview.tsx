// packages/.../StepReview.tsx
import { Loader2 } from 'lucide-react';
import type { ListingState } from '../hooks/useCreateListing';

interface StepReviewProps {
  state: ListingState;
  loading: boolean;
  serverError: string | null;
  onSubmit: () => void;
}

export function StepReview({ state, loading, serverError, onSubmit }: StepReviewProps) {
  return (
    <div className="bg-white rounded-xl border p-5 text-center">
      <h2 className="font-semibold mb-4">Review Your Listing</h2>
      <p className="text-sm text-slate-500 mb-4">Check all details before submitting.</p>
      {serverError && <p className="text-red-600 text-sm mb-3">{serverError}</p>}
      <button
        onClick={onSubmit}
        disabled={loading}
        className="px-6 py-2 bg-[#1A56DB] text-white rounded-lg disabled:opacity-50"
      >
        {loading ? <Loader2 className="inline w-4 h-4 animate-spin mr-1" /> : null}
        Submit Listing
      </button>
    </div>
  );
}