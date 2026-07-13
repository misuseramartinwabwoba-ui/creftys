import { useParams } from 'react-router-dom';

interface PlaceholderPageProps {
  title?: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  const params = useParams();
  const pathTitle = title || Object.values(params).join('/') || 'Page';
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-secondary-600 mb-4">{pathTitle}</h1>
        <p className="text-gray-600 text-lg">This page is under construction. Please check back soon.</p>
        <div className="mt-8 text-sm text-gray-400">🚧 OwnIt UG – Building Uganda's future 🚧</div>
      </div>
    </div>
  );
}
