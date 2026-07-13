import { useState } from 'react';

export const PropertyDescription = ({ description }: { description?: string }) => {
  const [showFull, setShowFull] = useState(false);
  if (!description) return null;
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Description</h3>
      <p className={`text-neutral-700 ${!showFull ? 'line-clamp-3' : ''}`}>{description}</p>
      <button onClick={() => setShowFull(!showFull)} className="text-primary-600 text-sm mt-1">{showFull ? 'Show less' : 'Read more'}</button>
    </div>
  );
};
