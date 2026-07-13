import { useState } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { ImagePlus, X } from 'lucide-react';

export default function BrokerSubmit() {
  const [form, setForm] = useState({
    title: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    type: 'HOUSE',
    purpose: 'SALE',
    description: '',
  });
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages(prev => [...prev, ...files]);
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(prev => [...prev, ...newPreviews]);
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    URL.revokeObjectURL(imagePreviews[index]);
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setMessage('⚠️ Please upload at least one photo');
      return;
    }
    setSubmitting(true);
    setMessage('');

    const formData = new FormData();
    formData.append('data', JSON.stringify(form));
    images.forEach(img => formData.append('images', img));

    try {
      const res = await fetch('/api/broker/properties/with-images', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('✅ Property submitted successfully! It will be reviewed soon.');
        setForm({ title: '', price: '', location: '', bedrooms: '', bathrooms: '', area: '', type: 'HOUSE', purpose: 'SALE', description: '' });
        setImages([]);
        setImagePreviews([]);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setMessage('❌ Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8 mb-8">
      <h1 className="text-2xl font-bold text-center mb-6">Submit a Property (with Photos)</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Title *</label>
          <input type="text" name="title" required value={form.title} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="e.g., Modern 4-Bedroom House in Kololo" />
        </div>
        <div>
          <label className="block text-sm font-medium">Price (UGX) *</label>
          <input type="number" name="price" required value={form.price} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="1200000000" />
        </div>
        <div>
          <label className="block text-sm font-medium">Location *</label>
          <input type="text" name="location" required value={form.location} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="e.g., Kololo, Kampala" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Bedrooms</label>
            <input type="number" name="bedrooms" value={form.bedrooms} onChange={handleChange} className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Bathrooms</label>
            <input type="number" name="bathrooms" value={form.bathrooms} onChange={handleChange} className="w-full border rounded px-3 py-2" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Area (sqm)</label>
          <input type="number" name="area" value={form.area} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Property Type</label>
            <select name="type" value={form.type} onChange={handleChange} className="w-full border rounded px-3 py-2">
              <option value="HOUSE">House</option>
              <option value="APARTMENT">Apartment</option>
              <option value="LAND">Land</option>
              <option value="COMMERCIAL">Commercial</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Purpose</label>
            <select name="purpose" value={form.purpose} onChange={handleChange} className="w-full border rounded px-3 py-2">
              <option value="SALE">For Sale</option>
              <option value="RENT">For Rent</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea name="description" rows={3} value={form.description} onChange={handleChange} className="w-full border rounded px-3 py-2" placeholder="Describe the property..."></textarea>
        </div>

        {/* Image upload */}
        <div>
          <label className="block text-sm font-medium mb-2">Photos (max 10, min 1)</label>
          <div className="flex items-center gap-2 mb-3">
            <label className="cursor-pointer bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded flex items-center gap-2">
              <ImagePlus size={18} /> Add Photos
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
            <span className="text-xs text-gray-500">{images.length} files selected</span>
          </div>
          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mt-2">
              {imagePreviews.map((src, idx) => (
                <div key={idx} className="relative group">
                  <img src={src} alt="preview" className="w-full h-24 object-cover rounded border" />
                  <button type="button" onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit" disabled={submitting} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
          {submitting ? 'Submitting...' : 'Submit Property'}
        </button>
        {message && <p className="text-center text-sm mt-2">{message}</p>}
      </form>
      <p className="text-xs text-gray-500 text-center mt-4">All submissions are reviewed before going live on the platform.</p>
    </div>
  );
}
