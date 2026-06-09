import { useState } from 'react';
import { ChevronDown, Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';
const sections = [
  { title: 'Homes', links: ['Homes for Sale', 'Apartments', 'Villas', 'Townhouses'] },
  { title: 'Land', links: ['Residential Plots', 'Agricultural Land', 'Commercial Land', 'Land Banking'] },
  { title: 'Rentals', links: ['Apartments for Rent', 'Houses for Rent', 'Offices', 'Warehouses'] },
  { title: 'Professionals', links: ['Brokers', 'Agencies', 'Lawyers', 'Surveyors'] },
  { title: 'Resources', links: ['Buyer Guide', 'Seller Guide', 'Diaspora Guide', 'Trust Center'] },
  { title: 'Company', links: ['About', 'Contact', 'Careers', 'Partners'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Cookie Policy'] },
];
export function MobileFooterAccordion() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (title: string) => setOpen(prev => ({ ...prev, [title]: !prev[title] }));
  return (
    <footer className="border-t border-slate-200 bg-white pt-6 pb-4 px-4 text-sm">
      {sections.map(section => (
        <div key={section.title} className="border-b border-slate-100 py-3">
          <button onClick={() => toggle(section.title)} className="flex justify-between items-center w-full font-semibold text-slate-800">
            {section.title} <ChevronDown className={`w-4 h-4 transition-transform ${open[section.title] ? 'rotate-180' : ''}`} />
          </button>
          {open[section.title] && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 text-slate-500">
              {section.links.map(link => <a key={link} href="#">{link}</a>)}
            </div>
          )}
        </div>
      ))}
      <div className="flex justify-center gap-6 my-6">
        <a href="#"><Facebook className="w-5 h-5 text-slate-400 hover:text-green-600" /></a>
        <a href="#"><Instagram className="w-5 h-5 text-slate-400 hover:text-green-600" /></a>
        <a href="#"><Youtube className="w-5 h-5 text-slate-400 hover:text-green-600" /></a>
        <a href="#"><MessageCircle className="w-5 h-5 text-slate-400 hover:text-green-600" /></a>
      </div>
      <div className="text-xs text-slate-400 text-center">© {new Date().getFullYear()} OwnIt UG – Trusted property platform</div>
    </footer>
  );
}
