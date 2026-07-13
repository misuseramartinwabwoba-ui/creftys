import { NavLink } from 'react-router-dom';
import { Home, Heart, Map, MessageSquare, User } from 'lucide-react';

export const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-neutral-200 z-30 lg:hidden pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around py-2 max-w-md mx-auto">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${isActive ? 'text-secondary-600' : 'text-neutral-500 hover:text-secondary-500'}`}>
          <Home size={22} /><span className="text-[10px] font-medium">Home</span>
        </NavLink>
        <NavLink to="/saved-properties" className={({ isActive }) => `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${isActive ? 'text-secondary-600' : 'text-neutral-500 hover:text-secondary-500'}`}>
          <Heart size={22} /><span className="text-[10px] font-medium">Saved</span>
        </NavLink>
        <NavLink to="/map" className={({ isActive }) => `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${isActive ? 'text-secondary-600' : 'text-neutral-500 hover:text-secondary-500'}`}>
          <Map size={22} /><span className="text-[10px] font-medium">Map</span>
        </NavLink>
        <NavLink to="/inbox" className={({ isActive }) => `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${isActive ? 'text-secondary-600' : 'text-neutral-500 hover:text-secondary-500'}`}>
          <MessageSquare size={22} /><span className="text-[10px] font-medium">Inbox</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${isActive ? 'text-secondary-600' : 'text-neutral-500 hover:text-secondary-500'}`}>
          <User size={22} /><span className="text-[10px] font-medium">Profile</span>
        </NavLink>
      </div>
    </div>
  );
};
