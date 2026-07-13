import { useState, useEffect } from 'react';

export const AvailableSlotsPicker = ({ onSelectSlot, selectedSlot }: any) => {
  const [slots, setSlots] = useState<string[]>([]);
  useEffect(() => {
    const slotsArray: string[] = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const day = new Date(now);
      day.setDate(now.getDate() + i);
      const dateStr = `${day.getMonth()+1}/${day.getDate()}`;
      for (let hour = 8; hour <= 16; hour++) {
        if (hour === 12) continue;
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour;
        slotsArray.push(`${dateStr} ${displayHour}:00 ${ampm}`);
      }
    }
    setSlots(slotsArray);
  }, []);
  if (!slots.length) return <p className="text-sm text-neutral-500">No slots available</p>;
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-neutral-600">Choose a time slot</label>
      <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
        {slots.map(slot => (
          <button key={slot} type="button" onClick={() => onSelectSlot(slot)} className={`text-sm p-2 rounded-lg border ${selectedSlot === slot ? 'bg-primary-600 text-white' : 'bg-white border-neutral-200'}`}>
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
};
