import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';

export const ParentPropertyLink = ({ parent }: { parent?: { id: string; name: string } }) => {
  if (!parent?.id) return null;
  return (
    <div className="bg-neutral-50 rounded-xl p-3 text-sm flex items-center gap-2">
      <Building2 className="w-4 h-4 text-neutral-500" />
      <span className="text-neutral-600">Part of:</span>
      <Link to={`/property/${parent.id}`} className="text-primary-600 hover:underline font-medium">{parent.name}</Link>
    </div>
  );
};
