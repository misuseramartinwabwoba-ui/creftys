import { useState } from 'react';
import { useCreateListing } from './hooks/useCreateListing';
import { StepBasics } from './steps/StepBasics';
import { StepLocation } from './steps/StepLocation';
import { StepDetails } from './steps/StepDetails';
import { StepMedia } from './steps/StepMedia';
import { StepDocuments } from './steps/StepDocuments';
import { StepContact } from './steps/StepContact';
import { StepReview } from './steps/StepReview';
import StepIndicator from './components/StepIndicator';

const STEPS = ['Basics', 'Location', 'Details', 'Media', 'Documents', 'Contact', 'Review'];

export default function CreateListingWizard() {
  const {
    step,
    next,
    prev,
    state,
    updateField,
    submit,
    loading,
    errors,
    serverError,
    gpsLoading,
    captureGPS,
  } = useCreateListing();

  const [successId, setSuccessId] = useState<string | null>(null);

  const handleSubmit = async () => {
    const result = await submit();
    if (result) {
      setSuccessId(result.id || result.propertyId || 'new');
    }
  };

  if (successId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-xl border p-8">
          <h1 className="text-2xl font-bold text-green-700 mb-2">Listing Submitted!</h1>
          <p className="text-slate-600 mb-4">
            Your property is now under verification. You can view it in your dashboard.
          </p>
          <button
            className="px-5 py-2 bg-[#1A56DB] text-white rounded-lg"
            onClick={() => window.location.href = '/dashboard/listings/' + successId}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-20">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Create New Listing</h1>
      <StepIndicator steps={STEPS} current={step} />

      {step === 0 && <StepBasics state={state} updateField={updateField} errors={errors} />}
      {step === 1 && (
        <StepLocation
          state={state}
          updateField={updateField}
          gpsLoading={gpsLoading}
          captureGPS={captureGPS}
          errors={errors}
        />
      )}
      {step === 2 && <StepDetails state={state} updateField={updateField} errors={errors} />}
      {step === 3 && <StepMedia state={state} updateField={updateField} errors={errors} />}
      {step === 4 && <StepDocuments state={state} updateField={updateField} />}
      {step === 5 && <StepContact state={state} updateField={updateField} errors={errors} />}
      {step === 6 && (
        <StepReview
          state={state}
          loading={loading}
          serverError={serverError}
          onSubmit={handleSubmit}
        />
      )}

      {step < 6 && (
        <div className="flex justify-between mt-8">
          {step > 0 && (
            <button onClick={prev} className="px-4 py-2 border rounded-lg text-sm">
              Previous
            </button>
          )}
          <button onClick={next} className="ml-auto px-4 py-2 bg-[#1A56DB] text-white rounded-lg text-sm">
            Next
          </button>
        </div>
      )}
    </div>
  );
}