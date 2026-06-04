import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

export const TourBookingForm = ({ onSubmit, submitted }: any) => {
  const [tourType, setTourType] = useState('inperson');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [wantFinancing, setWantFinancing] = useState(false);

  if (submitted) return <div className="text-green-600 text-sm">✅ Tour request sent!</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return alert("Select date and time");
    onSubmit({ tourType, date: selectedDate, time: selectedTime, name, phone, email, wantFinancing });
  };

  // Generate next 14 days
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  // Time slots 9am-5pm
  const times = [];
  for (let h = 9; h <= 17; h++) {
    for (let m = 0; m < 60; m += 30) {
      if (h === 17 && m > 0) continue;
      const hour = h > 12 ? h-12 : h;
      const ampm = h >= 12 ? 'PM' : 'AM';
      times.push(`${hour}:${m.toString().padStart(2,'0')} ${ampm}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-3">
        <label><input type="radio" name="tourType" value="inperson" checked={tourType === 'inperson'} onChange={() => setTourType('inperson')} /> In‑Person</label>
        <label><input type="radio" name="tourType" value="video" checked={tourType === 'video'} onChange={() => setTourType('video')} /> Video Chat</label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select required className="border rounded-lg p-2" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}>
          <option value="">Date</option>
          {dates.map(d => <option key={d.toISOString()} value={d.toISOString().slice(0,10)}>{d.toLocaleDateString()}</option>)}
        </select>
        <select required className="border rounded-lg p-2" value={selectedTime} onChange={e => setSelectedTime(e.target.value)}>
          <option value="">Time</option>
          {times.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <input type="text" placeholder="Name" required className="w-full border rounded-lg p-2" value={name} onChange={e => setName(e.target.value)} />
      <input type="tel" placeholder="Phone" required className="w-full border rounded-lg p-2" value={phone} onChange={e => setPhone(e.target.value)} />
      <input type="email" placeholder="Email" className="w-full border rounded-lg p-2" value={email} onChange={e => setEmail(e.target.value)} />
      <label><input type="checkbox" checked={wantFinancing} onChange={e => setWantFinancing(e.target.checked)} /> I want to talk about financing</label>
      <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded-lg">Schedule Tour</button>
      <p className="text-xs text-neutral-500">By scheduling, you agree to receive WhatsApp updates.</p>
    </form>
  );
};
