import { useNavigate } from 'react-router-dom';
import { QUICK_SEARCHES, TRENDING_SEARCHES } from '../../features/search/config/quickSearches';

export const QuickSearchBar = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {QUICK_SEARCHES.map(q => (
          <button
            key={q.label}
            onClick={() => navigate(q.to)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition shadow-sm"
          >
            {q.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {TRENDING_SEARCHES.map(t => (
          <button
            key={t.label}
            onClick={() => navigate(t.to)}
            className="flex items-center gap-1.5 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full text-sm font-medium text-amber-700 hover:bg-amber-100 transition"
          >
            🔥 {t.label}
          </button>
        ))}
      </div>
    </div>
  );
};
