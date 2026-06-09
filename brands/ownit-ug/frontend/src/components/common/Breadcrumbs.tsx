import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  const getDisplayName = (segment: string) => {
    return segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500 py-4 px-4 bg-gray-50 rounded-md mb-6">
      <Link to="/" className="hover:text-secondary-600 flex items-center gap-1">
        <Home size={14} /> Home
      </Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        return (
          <div key={name} className="flex items-center gap-1">
            <ChevronRight size={14} />
            {isLast ? (
              <span className="text-gray-700 font-medium">{getDisplayName(name)}</span>
            ) : (
              <Link to={routeTo} className="hover:text-secondary-600">
                {getDisplayName(name)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};