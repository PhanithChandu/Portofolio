import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/35 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-xl flex flex-col overflow-hidden animate-modal-enter"
      >
        <div className="px-6 sm:px-8 py-4 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              Curriculum Vitae — {PROFILE.fullName}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              B.Tech Artificial Intelligence &amp; Machine Learning · Saveetha School of Engineering
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-7 text-sm text-slate-700">
          {/* Header & Contact */}
          <div className="pb-5 border-b border-slate-200">
            <h3 className="font-display text-2xl font-bold text-slate-900">{PROFILE.fullName}</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.websiteLabel} · {PROFILE.location}
            </p>
          </div>

          {/* Summary */}
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 mb-2">Summary</h4>
            <p className="leading-relaxed text-slate-600">{PROFILE.summary}</p>
          </div>

          {/* Education */}
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 mb-3">Education</h4>
            <div className="space-y-3.5">
              {EDUCATION.map((item) => (
                <div
                  key={item.institution}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.institution}</p>
                    <p className="text-slate-600">
                      {item.credential}
                      {item.score ? ` · ${item.score}` : ''}
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 sm:text-right font-mono tabular-nums">
                    <span>{item.year}</span> · <span>{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 mb-3">Projects</h4>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900">{project.title}</p>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      GitHub Repository
                    </a>
                  </div>
                  <p className="mt-1 text-slate-600 leading-relaxed">{project.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 mb-2">Skills</h4>
            <div className="space-y-1.5 text-slate-600">
              {SKILL_GROUPS.map((group) => (
                <p key={group.index}>
                  <span className="font-semibold text-slate-800">{group.title}: </span>
                  {group.skills.join(', ')}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-4 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.resumePdfPath}
              download="Phanith_Chandu_Mittapalli_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download PDF
            </a>

            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Open Original PDF
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
