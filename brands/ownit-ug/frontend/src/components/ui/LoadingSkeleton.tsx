export const LoadingSkeleton = ({ className = "h-32 w-full" }: { className?: string }) => (
  <div className={`animate-pulse bg-neutral-100 rounded-xl ${className}`} />
);
export const PropertySkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
    <div className="h-96 bg-neutral-100 rounded-xl animate-pulse" />
    <div className="h-10 w-3/4 bg-neutral-100 rounded animate-pulse" />
    <div className="h-6 w-1/2 bg-neutral-100 rounded animate-pulse" />
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6"><div className="h-40 bg-neutral-100 rounded animate-pulse" /></div>
      <div className="space-y-6"><div className="h-40 bg-neutral-100 rounded animate-pulse" /></div>
    </div>
  </div>
);
