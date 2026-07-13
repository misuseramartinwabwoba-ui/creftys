import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { X, ChevronRight, User, PlusCircle, LogOut } from 'lucide-react';
import logoIcon from '../../assets/ownit-logo.svg';
import type { User as UserType } from '../../types/navigation';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  desktopNav: Array<{ key: string; label: string; to: string }>;
  user: UserType | null;
  onAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

export const MobileDrawer = ({ isOpen, onClose, desktopNav, user, onAuth, onLogout }: MobileDrawerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      dialogRef.current?.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    const dialog = dialogRef.current;
    dialog?.addEventListener('cancel', handleCancel);
    return () => dialog?.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 w-full max-w-sm h-full bg-white shadow-2xl m-0 ml-auto p-0 backdrop:bg-black/40 backdrop:backdrop-blur-sm open:flex flex-col"
      onClose={onClose}
      aria-label="Mobile navigation menu"
    >
      <div className="flex items-center justify-between p-5 border-b border-neutral-100">
        <NavLink to="/" className="flex items-center gap-2" onClick={onClose}>
          <img src={logoIcon} alt="OwnIt Uganda" className="h-8 w-auto" />
          <span className="text-xl font-black tracking-tight text-neutral-900">
            ownit<span className="text-secondary-600">ug</span>
            <span className="text-neutral-400 font-medium">.com</span>
          </span>
        </NavLink>
        <button
          onClick={onClose}
          className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition-colors"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <div className="space-y-1">
          {desktopNav.map(item => (
            <NavLink
              key={item.key}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between py-2 text-base font-medium ${
                  isActive ? 'text-secondary-600' : 'text-neutral-700 hover:text-secondary-600'
                }`
              }
              onClick={onClose}
            >
              {item.label} <ChevronRight size={16} aria-hidden="true" />
            </NavLink>
          ))}
        </div>
        <hr className="border-neutral-100" />
        <div className="space-y-1">
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Resources</p>
          <NavLink to="/buy/guide" className="block py-2 text-sm text-neutral-600 hover:text-secondary-600" onClick={onClose}>Buying Guide</NavLink>
          <NavLink to="/sell/guide" className="block py-2 text-sm text-neutral-600 hover:text-secondary-600" onClick={onClose}>Selling Guide</NavLink>
          <NavLink to="/insights/reports" className="block py-2 text-sm text-neutral-600 hover:text-secondary-600" onClick={onClose}>Market Reports</NavLink>
        </div>
        {user ? (
          <div className="pt-4 border-t border-neutral-100 space-y-3">
            <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
              <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-semibold">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                <p className="text-xs text-neutral-500 capitalize">{user.role} Account</p>
              </div>
            </div>
            <button
              onClick={() => { onClose(); onAuth('login'); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-medium text-sm rounded-lg transition-colors"
            >
              <User size={16} /> Dashboard
            </button>
            <button
              onClick={() => { onClose(); onAuth('login'); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg transition-colors"
            >
              <PlusCircle size={16} /> List Property
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 border border-red-200 text-red-600 font-medium text-sm rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        ) : (
          <div className="pt-4 border-t border-neutral-100 space-y-3">
            <button onClick={() => { onClose(); onAuth('login'); }} className="w-full py-3 text-center text-sm font-semibold text-white bg-secondary-600 hover:bg-secondary-700 rounded-xl transition-colors">Sign In</button>
            <button onClick={() => { onClose(); onAuth('register'); }} className="w-full py-3 text-center text-sm font-semibold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors">Join</button>
          </div>
        )}
      </div>
    </dialog>
  );
};