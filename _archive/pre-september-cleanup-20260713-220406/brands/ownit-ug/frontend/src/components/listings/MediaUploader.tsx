import { useRef } from 'react';
import { Image as ImageIcon, X, Video, Upload } from 'lucide-react';

interface MediaUploaderProps {
  images: string[];          // preview URLs
  onAdd: (files: FileList) => void;
  onRemove: (index: number) => void;
  videoPreviewUrl: string | null;
  onVideoChange: (file: File | null) => void;
}

export default function MediaUploader({
  images,
  onAdd,
  onRemove,
  videoPreviewUrl,
  onVideoChange,
}: MediaUploaderProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-4">
      {/* Photos */}
      <div>
        <h3 className="font-medium text-slate-900 mb-2">Photos *</h3>
        <div className="flex flex-wrap gap-3">
          {images.map((url, idx) => (
            <div key={idx} className="relative w-20 h-20 rounded-lg overflow-hidden border">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onRemove(idx)}
                className="absolute top-0 right-0 bg-black/50 text-white p-0.5 rounded-bl-lg"
                aria-label="Remove photo"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center hover:border-[#1A56DB] transition"
            aria-label="Add photo"
          >
            <ImageIcon className="w-6 h-6 text-slate-400" />
          </button>
        </div>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => e.target.files && onAdd(e.target.files)}
          className="hidden"
        />
        <p className="text-xs text-slate-400 mt-1">Up to 10 images. First is the cover.</p>
      </div>

      {/* Video */}
      <div>
        <h3 className="font-medium text-slate-900 mb-2 flex items-center gap-2">
          <Video className="w-4 h-4 text-[#1A56DB]" /> Walkthrough Video
        </h3>
        {videoPreviewUrl ? (
          <div className="relative max-w-xs">
            <video src={videoPreviewUrl} controls className="w-full rounded-lg" />
            <button
              type="button"
              onClick={() => onVideoChange(null)}
              className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full"
              aria-label="Remove video"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => videoInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-slate-300 rounded-lg hover:border-[#1A56DB] transition"
          >
            <Upload className="w-5 h-5 text-slate-400" />
            <span className="text-sm text-slate-600">Upload video (max 1 min)</span>
          </button>
        )}
        <input
          ref={videoInputRef}
          type="file"
          accept="video/*"
          onChange={(e) => onVideoChange(e.target.files?.[0] || null)}
          className="hidden"
        />
      </div>
    </div>
  );
}