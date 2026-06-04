import { useState, useEffect } from 'react';
import { ThumbsUp, Edit3, MapPin } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function FeedbackWidget({ propertyId, lat, lng }: { propertyId: string; lat: number; lng: number }) {
  const { user, setShowAuthModal } = useAuth();
  const [visitCount, setVisitCount] = useState(0);
  const [correctionNote, setCorrectionNote] = useState('');
  const [showCorrectionForm, setShowCorrectionForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`visit-${propertyId}`);
    setVisitCount(saved ? parseInt(saved) : 0);
  }, [propertyId]);

  const handleIWasHere = () => {
    if (!user) { setShowAuthModal(true); return; }
    const newCount = visitCount + 1;
    setVisitCount(newCount);
    localStorage.setItem(`visit-${propertyId}`, newCount.toString());
    alert('Thank you for confirming! Your feedback helps other buyers.');
  };

  const handleSubmitCorrection = async () => {
    if (!user) { setShowAuthModal(true); return; }
    if (!correctionNote.trim()) return;
    setSubmitting(true);
    localStorage.setItem(`feedback-${propertyId}`, JSON.stringify({ note: correctionNote, date: new Date() }));
    alert('Correction suggestion saved locally. Our team will review.');
    setCorrectionNote('');
    setShowCorrectionForm(false);
    setSubmitting(false);
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-4 mt-4">
      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
        <ThumbsUp className="w-4 h-4 text-primary-600" />
        Community Feedback
      </h4>
      {user ? (
        <div className="space-y-3">
          <button onClick={handleIWasHere} className="w-full py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" /> I visited this property
          </button>
          {!showCorrectionForm ? (
            <button onClick={() => setShowCorrectionForm(true)} className="w-full py-2 bg-neutral-50 text-neutral-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
              <Edit3 className="w-4 h-4" /> Suggest address correction
            </button>
          ) : (
            <div className="space-y-2">
              <textarea value={correctionNote} onChange={(e) => setCorrectionNote(e.target.value)} placeholder="Where is the correct location? (e.g., 'The plot is actually on Bombo Road...')" className="w-full p-2 text-sm border rounded-lg" rows={2} />
              <div className="flex gap-2">
                <button onClick={handleSubmitCorrection} disabled={submitting} className="flex-1 py-2 bg-primary-600 text-white rounded-lg text-sm disabled:opacity-50">Submit</button>
                <button onClick={() => setShowCorrectionForm(false)} className="flex-1 py-2 border rounded-lg text-sm">Cancel</button>
              </div>
            </div>
          )}
          <p className="text-xs text-neutral-500 text-center">{visitCount} people have confirmed visiting this property.</p>
        </div>
      ) : (
        <p className="text-sm text-neutral-600 text-center">
          <button onClick={() => setShowAuthModal(true)} className="text-primary-600 font-medium underline">Log in</button> to leave feedback and help others.
        </p>
      )}
    </div>
  );
}
