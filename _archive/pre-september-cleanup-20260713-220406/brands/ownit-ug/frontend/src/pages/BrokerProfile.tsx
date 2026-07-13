import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useAuth } from '../hooks/useAuth';

const serviceAreasOptions = ['Kampala', 'Wakiso', 'Mukono', 'Jinja', 'Mbarara', 'Gulu'];
const specialtyOptions = ['Residential', 'Commercial', 'Land', 'Farmland', 'Luxury', 'Short Stay', 'Student Housing'];
const roleOptions = ['Agent', 'Property Manager', 'Valuer', 'Lawyer', 'Surveyor', 'Developer'];

export default function BrokerProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    bio: '',
    avatar: '',
    serviceAreas: [] as string[],
    specialties: [] as string[],
    professionalRoles: [] as string[],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    fetch('/api/user/profile')
      .then(res => res.json())
      .then(data => {
        setProfile({
          bio: data.bio || '',
          avatar: data.avatar || '',
          serviceAreas: data.service_areas || [],
          specialties: data.specialties || [],
          professionalRoles: data.professional_roles || [],
        });
        setStep(data.onboarding_step || 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await fetch('/api/user/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    await fetch('/api/user/complete-onboarding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ step }),
    });
    setSaving(false);
    if (step < 4) setStep(step + 1);
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Complete Your Profile</h1>
      <p className="text-gray-600 mb-6">Step {step} of 4 – Tell us about yourself</p>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Bio</label>
            <textarea rows={3} value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} className="w-full border rounded px-3 py-2" placeholder="Tell us about your experience..." />
          </div>
          <div>
            <label className="block text-sm font-medium">Profile Photo URL</label>
            <input type="text" value={profile.avatar} onChange={e => setProfile({...profile, avatar: e.target.value})} className="w-full border rounded px-3 py-2" />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Service Areas (where you operate)</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {serviceAreasOptions.map(area => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setProfile(p => ({
                    ...p,
                    serviceAreas: p.serviceAreas.includes(area) ? p.serviceAreas.filter(a => a !== area) : [...p.serviceAreas, area]
                  }))}
                  className={`px-3 py-1 rounded-full text-sm ${profile.serviceAreas.includes(area) ? 'bg-secondary-600 text-white' : 'bg-gray-100'}`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Property Specialties</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {specialtyOptions.map(spec => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setProfile(p => ({
                    ...p,
                    specialties: p.specialties.includes(spec) ? p.specialties.filter(s => s !== spec) : [...p.specialties, spec]
                  }))}
                  className={`px-3 py-1 rounded-full text-sm ${profile.specialties.includes(spec) ? 'bg-secondary-600 text-white' : 'bg-gray-100'}`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Professional Roles (select all that apply)</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {roleOptions.map(role => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setProfile(p => ({
                    ...p,
                    professionalRoles: p.professionalRoles.includes(role) ? p.professionalRoles.filter(r => r !== role) : [...p.professionalRoles, role]
                  }))}
                  className={`px-3 py-1 rounded-full text-sm ${profile.professionalRoles.includes(role) ? 'bg-secondary-600 text-white' : 'bg-gray-100'}`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-semibold">Training & Onboarding</h2>
          <p>Watch these short videos to understand how OwnIt UG works.</p>
          <button onClick={() => window.open('/agent/training')} className="text-secondary-600">Go to Training →</button>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h2 className="font-semibold">Join Our WhatsApp Community</h2>
          <p>Connect with other agents, ask questions, and share tips.</p>
          <button onClick={() => window.open('https://chat.whatsapp.com/your-link')} className="bg-green-600 text-white px-4 py-2 rounded-lg">Join WhatsApp Group</button>
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <button onClick={handleSave} disabled={saving} className="px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700">
          {saving ? 'Saving...' : step === 4 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
}
