export const LandTenureInfo = ({ data }: any) => (
  <div className="bg-white rounded-xl border p-5">
    <h3 className="text-lg font-semibold mb-2">Land & Tenure Details</h3>
    <p className="text-sm text-neutral-600">{data.tenureType || 'Tenure information not available'}</p>
  </div>
);
