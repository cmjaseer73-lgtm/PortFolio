import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="glass flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden bg-[var(--bg2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--bd)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[var(--a)]" />
            <div>
              <h3 className="text-base font-semibold">{PORTFOLIO_DATA.name.full} – Resume</h3>
              <p className="m-0 text-xs text-[var(--mut)]">PDF Document</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn !px-3.5 !py-2 text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open in New Tab
            </a>
            <a
              href={PORTFOLIO_DATA.resumeUrl}
              download={PORTFOLIO_DATA.resumeFileName}
              className="btn p !px-3.5 !py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)] text-[var(--tx)] transition hover:border-[var(--bd-strong)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-black/20">
          <iframe
            src={PORTFOLIO_DATA.resumeUrl}
            title="Muhammed Jaseer C M Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
