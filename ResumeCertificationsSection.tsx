import { FileText, Download, Award, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { CERTIFICATION_SLOTS, PROFILE, PROJECTS, TECHNICAL_SKILLS } from '../data/portfolioData';

interface ResumeCertificationsSectionProps {
  isResumeModalOpen: boolean;
  onOpenResumeModal: () => void;
  onCloseResumeModal: () => void;
}

export function ResumeCertificationsSection({
  isResumeModalOpen,
  onOpenResumeModal,
  onCloseResumeModal,
}: ResumeCertificationsSectionProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseResumeModal();
      }
    };
    if (isResumeModalOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isResumeModalOpen, onCloseResumeModal]);

  return (
    <div className="border-b border-[#c4b5fd]/10">
      {/* Resume Section */}
      <section id="resume" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="surface-card flex flex-col justify-between gap-8 rounded-2xl p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">05. Resume</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
              Curriculum Vitae &amp; Academic Profile
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#b8b0cc]">
              Resume PDF placeholder — the formatted downloadable PDF will be attached here once
              provided. You can preview the current academic summary below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg lavender-accent-gradient px-5 py-2.5 text-sm font-semibold text-[#09070f] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="border-t border-[#c4b5fd]/10">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">
              06. Certifications
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
              Courses &amp; Credentials
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#b8b0cc]">
              Dedicated slots reserved for verified technical certifications and workshops.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATION_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="surface-card flex flex-col justify-between rounded-2xl border-dashed p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c4b5fd]/15 bg-[#171226] text-[#c4b5fd]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tabular text-xs text-[#9288ab]">
                      {slot.slotLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#f8f7fc]">
                    {slot.focusArea}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9e94b8]">{slot.status}</p>
                </div>

                <p className="mt-6 border-t border-[#c4b5fd]/10 pt-4 text-xs font-medium text-[#7e7499]">
                  Issuer · Credential ID — To be updated
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Preview / Print Modal */}
      {isResumeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040307]/80 p-4 backdrop-blur-sm"
          onClick={onCloseResumeModal}
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#c4b5fd]/12 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c4b5fd]/20 bg-[#1a142b] text-[#c4b5fd]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-xl font-semibold text-[#f8f7fc]"
                  >
                    {PROFILE.name} — Resume Placeholder
                  </h3>
                  <p className="text-xs text-[#a78bfa]">
                    Formatted PDF file will be linked once uploaded
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onCloseResumeModal}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c4b5fd]/15 bg-[#151122] text-[#e9d5ff] transition-colors hover:border-[#c4b5fd]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-[#c4bcd8]">
              <div>
                <p className="text-xs font-medium text-[#9288ab]">Headline</p>
                <p className="mt-1 font-medium text-[#f8f7fc]">{PROFILE.headline}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9288ab]">Education</p>
                <p className="mt-1 font-medium text-[#f8f7fc]">{PROFILE.education.degree}</p>
                <p className="text-xs text-[#b8b0cc]">
                  {PROFILE.education.institution} · {PROFILE.education.duration}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9288ab]">Technical Skills</p>
                <p className="mt-1 leading-relaxed text-[#e2dcf2]">
                  {TECHNICAL_SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9288ab]">Projects</p>
                <ul className="mt-2 space-y-2 text-[#e2dcf2]">
                  {PROJECTS.map((p) => (
                    <li key={p.id}>
                      <span className="font-medium text-[#f8f7fc]">{p.title}</span>
                      <span className="text-[#9288ab]"> — {p.stack}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#c4b5fd]/12 pt-5">
              <p className="text-xs text-[#9288ab]">
                Placeholder summary generated from portfolio details.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#c4b5fd]/25 bg-[#191329] px-4 py-2 text-xs font-medium text-[#f5f3ff] transition-colors hover:border-[#c4b5fd]/45 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
              >
                <Printer className="h-4 w-4 text-[#c4b5fd]" aria-hidden="true" />
                <span>Print Summary</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
