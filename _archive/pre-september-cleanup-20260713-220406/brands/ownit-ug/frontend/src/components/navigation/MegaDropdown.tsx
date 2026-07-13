import { NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback, useId } from 'react';
import type { NavSection } from '../../config/navigation';

interface MegaDropdownProps {
  sections: NavSection[];
  label: string;
  basePaths: string[];
}

const useActiveParent = (basePaths: string[]) => {
  const { pathname } = useLocation();
  return basePaths.some(p => pathname === p || pathname.startsWith(p + '/'));
};

export const MegaDropdown = ({ sections, label, basePaths }: MegaDropdownProps) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const isActive = useActiveParent(basePaths);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || matchMedia('(pointer: coarse)').matches);
  }, []);

  const handleOpen = useCallback(() => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  }, []);
  const handleClose = useCallback(() => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [useLocation().pathname]);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <div
      className="relative"
      ref={containerRef}
      onMouseEnter={!isTouch ? handleOpen : undefined}
      onMouseLeave={!isTouch ? handleClose : undefined}
    >
      <button
        className={`px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md whitespace-nowrap ${
          isActive || open ? 'text-secondary-600 bg-neutral-50' : 'text-neutral-700 hover:text-secondary-600'
        }`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={id}
        onClick={() => setOpen(prev => !prev)}
        onKeyDown={e => {
          if (e.key === 'Escape') setOpen(false);
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(prev => !prev);
          }
        }}
      >
        {label}
      </button>
      {open && (
        <div
          id={id}
          role="menu"
          className="absolute top-full left-0 mt-1 w-[min(560px,calc(100vw-2rem))] bg-white rounded-2xl shadow-xl border border-neutral-100 p-6 z-50 flex gap-8 transition-all duration-150"
          onKeyDown={e => e.key === 'Escape' && setOpen(false)}
        >
          {sections.map((section, idx) => (
            <div key={idx} className={`flex-1 ${section.isResource ? 'border-l border-neutral-100 pl-6' : ''}`}>
              {section.header && <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">{section.header}</h4>}
              <ul className="space-y-2">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `block text-sm rounded-md transition-colors duration-150 ${
                          isActive ? 'text-secondary-600 font-medium' : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 p-1'
                        }`
                      }
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};