import { NavLink, useLocation } from 'react-router-dom';
import { Search, Bell, Heart, Video, CreditCard, MessageCircle, User } from 'lucide-react';

const sidebarLinks = [
  { label: 'Search', to: '/search', icon: Search },
  { label: 'Updates', to: '/updates', icon: Bell },
  { label: 'Favourites', to: '/saved-properties', icon: Heart },
  { label: 'Reels', to: '/reels', icon: Video },
  { label: 'Instalments', to: '/installments', icon: CreditCard },
  { label: 'Inbox', to: '/inbox', icon: MessageCircle },
  { label: 'Profile', to: '/profile', icon: User },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside aria-label="Primary" className="hidden lg:block">
      <nav className="flex flex-col items-center w-16 bg-white border-r border-slate-100 py-3 space-y-5 sticky top-24 h-[calc(100vh-6rem)]">
        {sidebarLinks.map(({ label, to, icon: Icon }) => {
          const isActive = location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              aria-current={isActive ? 'page' : undefined}
              className={`group flex flex-col items-center gap-0.5 text-xs font-medium transition-colors ${
                isActive ? 'text-[#1A56DB]' : 'text-slate-800 hover:text-[#1A56DB]'
              }`}
            >
              <span
                className={`relative flex items-center justify-center w-9 h-9 rounded-full transition-all ${
                  isActive ? 'bg-[#1A56DB]' : 'group-hover:bg-[#1A56DB]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-800 group-hover:text-white'
                  }`}
                />
              </span>
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}