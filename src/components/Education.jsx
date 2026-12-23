import { useState } from 'react';
import { Award, Download, ExternalLink, GraduationCap, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Education() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="education">
      <div className="wrap">
        <div className="eyebrow rv">Education &amp; Certifications</div>
        <h2 className="sh rv">
          Academic <span className="grad">background</span>
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {PORTFOLIO_DATA.education.map((edu) => (
            <div className="glass rv flex items-start gap-4 p-6" key={edu.degree}>
              {edu.image ? (
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/95 p-1">
                  <img
                    src={edu.image}
                    alt={edu.institution}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[rgba(79,140,255,0.14)] text-[var(--a)]">
                  <GraduationCap className="h-6 w-6" />
                </div>
              )}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--a)]">
                  {edu.period}
                </div>
                <h3 className="mt-1 text-lg font-semibold">{edu.degree}</h3>
                <p className="mt-1 text-sm text-[var(--mut)]">{edu.institution}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="rv mb-4 flex items-center gap-2 text-lg font-semibold">
            <Award className="h-5 w-5 text-[var(--a)]" />
            Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <div
                key={cert.name}
                className="glass rv flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div>
                  <div className="text-sm font-semibold">{cert.name}</div>
                  {cert.issuer && (
                    <div className="mt-0.5 text-xs text-[var(--mut)]">Issued by {cert.issuer}</div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="btn !px-3.5 !py-1.5 text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <a
                    href={cert.doc}
                    download={cert.fileName}
                    className="btn p !px-3.5 !py-1.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.name} preview`}
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="glass flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden bg-[var(--bg2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--bd)] px-5 py-3.5">
              <div className="text-sm font-semibold">{previewCert.name}</div>
              <div className="flex items-center gap-2">
                <a
                  href={previewCert.doc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn !px-3 !py-1.5 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
                <a
                  href={previewCert.doc}
                  download={previewCert.fileName}
                  className="btn p !px-3 !py-1.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="grid h-8 w-8 place-items-center rounded-full border border-[var(--bd)] bg-[var(--card)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={previewCert.doc}
              title={previewCert.name}
              className="h-full w-full flex-1 border-0 bg-black/20"
            />
          </div>
        </div>
      )}
    </section>
  );
}
