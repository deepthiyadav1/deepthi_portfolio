import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutEducationSection() {
  return (
    <div className="border-b border-[#c4b5fd]/10">
      {/* About Me Section */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">01. About Me</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
              Exploring intelligence, software, and practical design.
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#c4bcd8]">
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
              {PROFILE.education.coreInterests.map((interest) => (
                <div
                  key={interest}
                  className="surface-card rounded-xl px-5 py-4 text-sm font-medium text-[#e9d5ff]"
                >
                  {interest}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-t border-[#c4b5fd]/10">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">02. Education</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
                Academic Foundation
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="surface-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c4b5fd]/20 bg-[#1a142b] text-[#c4b5fd]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#a78bfa]">
                        {PROFILE.education.yearStatus}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#f8f7fc]">
                        {PROFILE.education.degree}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono-tabular text-sm font-medium text-[#d8b4fe]">
                    {PROFILE.education.duration}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#c4b5fd]/12 pt-5 text-sm text-[#b8b0cc]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                    <span>{PROFILE.education.institution}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                    <span className="font-mono-tabular">Batch {PROFILE.education.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
