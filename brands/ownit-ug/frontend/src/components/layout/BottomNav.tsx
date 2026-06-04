import { NavLink } from 'react-router-dom';
const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Map', path: '/map' },
  { label: 'Reels', path: '/reels' },
  { label: 'Saved', path: '/saved' },
  { label: 'Profile', path: '/profile' },
];
export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-2 z-50 md:hidden">
      {navItems.map(({ label, path }) => (
        <NavLink key={label} to={path} className={({ isActive }) => `flex flex-col items-center text-xs ${isActive ? 'text-primary-600 font-medium' : 'text-neutral-500'}`}>
          <span className="text-base">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
