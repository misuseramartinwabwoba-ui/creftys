import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export default function WhatsAppGroups() {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch('/api/whatsapp/groups')
      .then(res => res.json())
      .then(setGroups);
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">OwnIt UG WhatsApp Communities</h1>
      <div className="space-y-4">
        {groups.map((group: any) => (
          <div key={group.id} className="border rounded-lg p-4">
            <h2 className="font-semibold">{group.name}</h2>
            <p className="text-sm text-gray-600">{group.description}</p>
            <a href={group.invite_link} target="_blank" className="mt-2 inline-block bg-green-600 text-white px-4 py-2 rounded-lg">Join Group</a>
          </div>
        ))}
      </div>
    </div>
  );
}
