import { LoaderCircle } from 'lucide-react';

export default function Loader({ full = false, label = 'Loading…' }) {
  return (
    <div
      className={`loader ${full ? 'loader-full' : ''}`.trim()}
      role="status"
      aria-live="polite"
    >
      <LoaderCircle className="spin" size={22} />
      <span>{label}</span>
    </div>
  );
}