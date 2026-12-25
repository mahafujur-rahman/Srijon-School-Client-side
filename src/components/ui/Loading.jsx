import { LoaderCircle } from 'lucide-react';

export default function Loading({ label = 'লোড হচ্ছে', fullScreen = false, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-sm font-medium text-slate-600 ${fullScreen ? 'min-h-[60vh]' : 'py-8'} ${className}`}
      role="status"
      aria-live="polite"
    >
      <LoaderCircle className="h-5 w-5 animate-spin text-emerald-700 motion-reduce:animate-none" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
