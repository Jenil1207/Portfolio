import { Download } from 'lucide-react';

export default function ResumeButton({ variant = 'primary' }) {
  const base = 'inline-flex items-center gap-2 rounded-md font-medium px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400';
  const styles = variant === 'secondary'
    ? 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
    : 'bg-teal-500/90 hover:bg-teal-400 text-black shadow-lg shadow-teal-500/20';

  return (
    <a
      href="/Resume.pdf"
      download="Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles}`}
    >
      <Download size={16} />
      Resume
    </a>
  );
}
