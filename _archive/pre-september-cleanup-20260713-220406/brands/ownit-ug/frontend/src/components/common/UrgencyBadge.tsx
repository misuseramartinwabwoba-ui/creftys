import React, { useEffect, useState } from 'react';
import { Clock, Calendar, AlertCircle } from 'lucide-react';

interface UrgencyBadgeProps {
  propertyId?: string;
  className?: string;
}

// Working hours: 9 AM to 5 PM (can be adjusted)
const WORK_START_HOUR = 9;
const WORK_END_HOUR = 17;

const getNextAvailableSlot = (): { time: string; isToday: boolean; minutesFromNow: number } => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // If within working hours, suggest next hour or within 30 minutes
  if (currentHour >= WORK_START_HOUR && currentHour < WORK_END_HOUR) {
    let targetHour = currentHour;
    let targetMinute = currentMinute + 30; // suggest 30 minutes from now
    let isToday = true;
    
    if (targetMinute >= 60) {
      targetHour += 1;
      targetMinute -= 60;
    }
    
    if (targetHour >= WORK_END_HOUR) {
      // Next day 9 AM
      targetHour = WORK_START_HOUR;
      targetMinute = 0;
      isToday = false;
    }
    
    const minutesFromNow = (targetHour - currentHour) * 60 + (targetMinute - currentMinute);
    const timeString = `${targetHour.toString().padStart(2, '0')}:${targetMinute.toString().padStart(2, '0')}`;
    return { time: timeString, isToday, minutesFromNow };
  }
  
  // After working hours → suggest tomorrow 9 AM
  return { time: `${WORK_START_HOUR}:00`, isToday: false, minutesFromNow: (24 - currentHour + WORK_START_HOUR) * 60 };
};

export const UrgencyBadge: React.FC<UrgencyBadgeProps> = ({ propertyId, className = '' }) => {
  const [slot, setSlot] = useState<{ time: string; isToday: boolean; minutesFromNow: number } | null>(null);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    setSlot(getNextAvailableSlot());
  }, []);

  const handleBookTour = () => {
    // Track lead or open modal
    setBooked(true);
    alert(`Tour request submitted! An agent will confirm ${slot?.isToday ? `today at ${slot?.time}` : `tomorrow at ${slot?.time}`}.`);
    // You can integrate with your backend lead API here
  };

  if (!slot) return null;

  const urgencyColor = slot.minutesFromNow <= 60 ? 'bg-red-100 border-red-300 text-red-800' : 'bg-amber-100 border-amber-300 text-amber-800';
  const urgencyIcon = slot.minutesFromNow <= 30 ? <AlertCircle className="w-4 h-4 animate-pulse" /> : <Clock className="w-4 h-4" />;

  return (
    <div className={`rounded-xl border p-4 ${urgencyColor} ${className}`}>
      <div className="flex items-start gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          {urgencyIcon}
          <span className="font-semibold text-sm">
            {slot.isToday ? 'Today' : 'Tomorrow'} at {slot.time}
          </span>
        </div>
        <div className="flex-1 text-sm">
          {slot.minutesFromNow <= 30 ? (
            <span>⚡ Last minute slot! Only {slot.minutesFromNow} minutes left to book this tour.</span>
          ) : slot.minutesFromNow <= 60 ? (
            <span>🔥 High demand – next available tour in {slot.minutesFromNow} minutes.</span>
          ) : (
            <span>📅 Secure your visit – slots fill quickly.</span>
          )}
        </div>
        <button
          onClick={handleBookTour}
          disabled={booked}
          className="bg-white/80 hover:bg-white text-slate-800 px-4 py-1.5 rounded-lg text-sm font-semibold transition shadow-sm disabled:opacity-50"
        >
          {booked ? 'Requested' : 'Book now'}
        </button>
      </div>
    </div>
  );
};
