import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useAuth } from '../hooks/useAuth';

export default function AgentTraining() {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [completed, setCompleted] = useState(user?.trainingCompleted || false);

  useEffect(() => {
    fetch('/api/training/videos')
      .then(res => res.json())
      .then(setVideos);
  }, []);

  const completeTraining = async () => {
    await fetch('/api/user/training-complete', { method: 'POST' });
    setCompleted(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Broker Training</h1>
      <div className="space-y-4">
        {videos.map((video: any) => (
          <div key={video.id} className="border rounded-lg p-4">
            <h2 className="font-semibold">{video.title}</h2>
            <p className="text-sm text-gray-600">Duration: {video.duration}</p>
            <a href={video.url} target="_blank" className="text-secondary-600 text-sm">Watch →</a>
          </div>
        ))}
      </div>
      {!completed && (
        <button onClick={completeTraining} className="mt-6 bg-green-600 text-white px-4 py-2 rounded-lg">
          Mark Training as Completed
        </button>
      )}
      {completed && <p className="mt-4 text-green-600">✅ Training completed! You can now list properties.</p>}
    </div>
  );
}
