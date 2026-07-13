import { useRef, useState } from 'react';
import { Plus, X, Video, Upload, Loader2, Image } from 'lucide-react';
import type { ListingState } from '../hooks/useCreateListing';

const MAX_IMAGES = 15;
const MAX_VIDEOS = 2;
const MAX_VIDEO_DURATION = 90;

interface StepMediaProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
  errors: Record<string, string>;
}

export function StepMedia({ state, updateField, errors }: StepMediaProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);
  const [videoNote, setVideoNote] = useState<string | null>(null);

  const images: File[] = state.images || [];
  const imagePreviews: string[] = state.imagePreviewUrls || [];
  const videos: File[] = state.videos || [];
  const videoPreviews: string[] = state.videoPreviewUrls || [];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setImageUploading(true);

    const newImages: File[] = [];
    const newPreviews: string[] = [];

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/') && images.length + newImages.length < MAX_IMAGES) {
        newImages.push(file);
        newPreviews.push(URL.createObjectURL(file));
      }
    });

    if (newImages.length > 0) {
      updateField('images', [...images, ...newImages]);
      updateField('imagePreviewUrls', [...imagePreviews, ...newPreviews]);
    }

    setImageUploading(false);
    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    updateField('images', images.filter((_, i) => i !== index));
    updateField('imagePreviewUrls', imagePreviews.filter((_, i) => i !== index));
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    
    if (!file) return;

    if (videos.length >= MAX_VIDEOS) {
      alert(`Maximum ${MAX_VIDEOS} videos allowed`);
      return;
    }

    setVideoUploading(true);
    setVideoNote(null);

    const video = document.createElement('video');
    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      const duration = video.duration;
      URL.revokeObjectURL(video.src);
      
      if (duration > MAX_VIDEO_DURATION) {
        setVideoNote(`Video is ${Math.round(duration)}s. First ${MAX_VIDEO_DURATION}s will be used.`);
      }

      const preview = URL.createObjectURL(file);
      updateField('videos', [...videos, file]);
      updateField('videoPreviewUrls', [...videoPreviews, preview]);
      setVideoUploading(false);
    };

    video.onerror = () => {
      URL.revokeObjectURL(video.src);
      const preview = URL.createObjectURL(file);
      updateField('videos', [...videos, file]);
      updateField('videoPreviewUrls', [...videoPreviews, preview]);
      setVideoUploading(false);
    };

    video.src = URL.createObjectURL(file);
  };

  const handleRemoveVideo = (index: number) => {
    updateField('videos', videos.filter((_, i) => i !== index));
    updateField('videoPreviewUrls', videoPreviews.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border p-5">
        <h3 className="font-medium mb-3 flex items-center gap-2">
          <Image className="w-5 h-5 text-[#1A56DB]" />
          Photos * (max {MAX_IMAGES})
        </h3>
        <div className="flex flex-wrap gap-3">
          {imagePreviews.map((url, idx) => (
            <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden border group">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button onClick={() => handleRemoveImage(idx)} className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {images.length < MAX_IMAGES && (
            <button onClick={() => imageInputRef.current?.click()} disabled={imageUploading}
              className="w-24 h-24 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center hover:border-[#1A56DB] transition disabled:opacity-50">
              {imageUploading ? <Loader2 className="w-6 h-6 animate-spin text-slate-400" /> : (
                <><Plus className="w-6 h-6 text-slate-400" /><span className="text-xs text-slate-400 mt-1">Add</span></>
              )}
            </button>
          )}
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
        {errors.images && <p className="text-red-500 text-xs mt-2">{errors.images}</p>}
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h3 className="font-medium mb-3 flex items-center gap-2">
          <Video className="w-5 h-5 text-[#1A56DB]" />
          Videos (max {MAX_VIDEOS}, up to {MAX_VIDEO_DURATION}s)
        </h3>
        <div className="flex flex-wrap gap-3">
          {videoPreviews.map((url, idx) => (
            <div key={idx} className="relative w-40 h-28 rounded-lg overflow-hidden border group">
              <video src={url} className="w-full h-full object-cover" controls />
              <button onClick={() => handleRemoveVideo(idx)} className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {videos.length < MAX_VIDEOS && (
            <button onClick={() => videoInputRef.current?.click()} disabled={videoUploading}
              className="w-40 h-28 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center hover:border-[#1A56DB] transition disabled:opacity-50">
              {videoUploading ? <Loader2 className="w-6 h-6 animate-spin text-slate-400" /> : (
                <><Upload className="w-5 h-5 text-slate-400" /><span className="text-xs text-slate-400 mt-1">Upload video</span></>
              )}
            </button>
          )}
        </div>
        {videoNote && <p className="text-amber-600 text-xs mt-2">{videoNote}</p>}
        <input ref={videoInputRef} type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
      </div>
    </div>
  );
}
