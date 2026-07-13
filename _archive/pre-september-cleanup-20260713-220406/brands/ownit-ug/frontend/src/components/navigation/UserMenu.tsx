import { useState, useRef, useEffect } from 'react';
import { ChevronDown, User, Heart, MessageSquare, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserMenuProps {
  userName: string;
  onLogout: () => void;
}

export const UserMenu = ({ userName, onLogout }: UserMenuProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initial = userName?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="relative" ref={containerRef}>
      <button
        className="flex items-center gap-1 rounded-full p-1 transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-secondary-500"
        onClick={() => setOpen(prev => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <div className="w-8 h-8 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-semibold text-sm">
          {initial}
        </div>
        <ChevronDown size={14} className="text-neutral-500" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-neutral-200 py-1 z-50"
          onKeyDown={e => e.key === 'Escape' && setOpen(false)}
        >
          <button onClick={() => { setOpen(false); navigate('/dashboard'); }} className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 flex items-center gap-2">
            <User size={16} /> Dashboard
          </button>
          <button onClick={() => { setOpen(false); navigate('/saved-properties'); }} className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 flex items-center gap-2">
            <Heart size={16} /> Saved
          </button>
          <button onClick={() => { setOpen(false); navigate('/inbox'); }} className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 flex items-center gap-2">
            <MessageSquare size={16} /> Inbox
          </button>
          <button onClick={() => { setOpen(false); navigate('/profile'); }} className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 flex items-center gap-2">
            <Settings size={16} /> Settings
          </button>
          <hr className="my-1" />
          <button onClick={() => { setOpen(false); onLogout(); }} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
};