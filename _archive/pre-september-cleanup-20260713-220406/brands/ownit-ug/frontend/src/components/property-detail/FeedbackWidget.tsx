export const FeedbackWidget = ({ propertyId, lat, lng }: { propertyId: string; lat: number; lng: number }) => (
  <div className="bg-white rounded-xl border p-5">
    <h3 className="text-lg font-semibold mb-2">Community feedback</h3>
    <p className="text-sm text-neutral-600">Log in to leave feedback and help others.</p>
  </div>
);
