import { useState } from 'react';
import { ArrowRight, Download, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="border-b border-[#c4b5fd]/10 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-xs font-medium tracking-wide text-[#c4b5fd]">
              <span>REVA University, Bengaluru</span>
              <span aria-hidden="true" className="mx-2 text-[#6b6185]">
                ·
              </span>
              <span className="font-mono-tabular">Batch 2025–2029</span>
            </p>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#f8f7fc] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-[#d8b4fe] sm:text-xl [text-wrap:balance]">
              {PROFILE.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#b8b0cc] sm:text-[17px]">
              {PROFILE.introduction}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg lavender-accent-gradient px-5 py-2.5 text-sm font-semibold text-[#09070f] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#c4b5fd]/20 bg-[#120f1c] px-5 py-2.5 text-sm font-medium text-[#ede9fe] transition-colors duration-150 hover:border-[#c4b5fd]/40 hover:bg-[#191426] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
              >
                <Download className="h-4 w-4 text-[#c4b5fd]" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right column: Matching-height editorial visual container */}
          <div className="lg:col-span-5">
            <div className="surface-card relative h-72 overflow-hidden rounded-2xl sm:h-88 lg:h-full lg:min-h-[380px]">
              {!imgError ? (
                <img
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b122b] via-[#0e0b16] to-[#07060b] p-8 text-center">
                  <Cpu className="mb-3 h-10 w-10 text-[#a78bfa]" aria-hidden="true" />
                  <p className="font-display text-lg font-medium text-[#ede9fe]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-[#9c92b3]">
                    B.Tech CSE · Artificial Intelligence &amp; Machine Learning
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07060b]/70 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width academic summary row below hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#c4b5fd]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#9288ab]">Specialization</p>
            <p className="mt-1.5 text-sm font-semibold text-[#f4f1fa]">
              CSE (AI &amp; Machine Learning)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#9288ab]">University</p>
            <p className="mt-1.5 text-sm font-semibold text-[#f4f1fa]">
              REVA University, Bengaluru
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#9288ab]">Academic Period</p>
            <p className="mt-1.5 font-mono-tabular text-sm font-semibold text-[#f4f1fa]">
              2025–2029
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#9288ab]">Core Interests</p>
            <p className="mt-1.5 text-sm font-semibold text-[#f4f1fa]">
              AI/ML · Python · Web Development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
