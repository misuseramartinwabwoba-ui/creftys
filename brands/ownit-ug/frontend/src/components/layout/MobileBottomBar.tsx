import { NavLink } from 'react-router-dom';
import { Video, CreditCard, Heart, MessageCircle, User } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const navItems = [
  { label: 'Reels', path: '/reels', icon: Video },
  { label: 'Instalments', path: '/installments', icon: CreditCard },
  { label: 'Saved', path: '/saved-properties', icon: Heart },
  { label: 'Inbox', path: '/inbox', icon: MessageCircle },
  { label: 'Profile', path: '/profile', icon: User },
];

export default function MobileBottomBar() {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setVisible(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around py-2 z-50 transition-transform duration-300 lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {navItems.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={label}
          to={path}
          className={({ isActive }) =>
            `flex flex-col items-center text-xs gap-0.5 ${
              isActive ? 'text-[#1A56DB] font-medium' : 'text-slate-500'
            }`
          }
        >
          <Icon className="w-5 h-5" />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}