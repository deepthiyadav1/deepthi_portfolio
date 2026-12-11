import { useState, useEffect } from 'react';
import { FolderGit2, ArrowUpRight, ExternalLink, X, Code2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeGithubNoticeId, setActiveGithubNoticeId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleImageError = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section id="projects" className="border-b border-[#c4b5fd]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">04. Projects</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
            Academic &amp; Practical Builds
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#b8b0cc]">
            A collection of projects spanning AI concepts, Python data analysis, software
            management systems, and front-end web applications.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const isGithubNoticeVisible = activeGithubNoticeId === project.id;

            return (
              <article
                key={project.id}
                className="surface-card surface-card-hover flex flex-col overflow-hidden rounded-2xl"
              >
                {/* 16:9 image container with fallback */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#c4b5fd]/10 bg-[#0d0b14]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b122b] via-[#100d19] to-[#07060b] p-6 text-center">
                      <Code2 className="mb-2 h-8 w-8 text-[#a78bfa]" aria-hidden="true" />
                      <span className="font-display text-sm font-medium text-[#e9d5ff]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0b14]/80 via-transparent to-transparent"
                  />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#a78bfa]">{project.category}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#f8f7fc] [text-wrap:balance]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b8b0cc]">
                      {project.shortDescription}
                    </p>

                    {project.showFeaturesOnCard && project.focusAreas.length > 0 && (
                      <div className="mt-4 border-t border-[#c4b5fd]/10 pt-3.5">
                        <p className="text-xs font-medium text-[#c4b5fd]">Key Features</p>
                        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#c4bcd8]">
                          {project.focusAreas.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#a78bfa]"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <p className="mt-4 text-xs font-medium text-[#9288ab]">{project.stack}</p>
                  </div>

                  <div className="mt-6 border-t border-[#c4b5fd]/10 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#ede9fe] transition-colors hover:text-[#c4b5fd] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] rounded-sm"
                      >
                        <span>Project Overview</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg lavender-accent-gradient px-3.5 py-2 text-xs font-semibold text-[#09070f] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#c4b5fd]/20 bg-[#141021] px-3.5 py-2 text-xs font-medium text-[#d8b4fe] transition-colors hover:border-[#c4b5fd]/40 hover:bg-[#1c162e] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub Repository</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveGithubNoticeId((prev) =>
                                prev === project.id ? null : project.id,
                              )
                            }
                            aria-expanded={isGithubNoticeVisible}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#c4b5fd]/20 bg-[#141021] px-3.5 py-2 text-xs font-medium text-[#d8b4fe] transition-colors hover:border-[#c4b5fd]/40 hover:bg-[#1c162e] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub Link</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {!project.githubUrl && isGithubNoticeVisible && (
                      <p className="mt-3 rounded-lg border border-[#c4b5fd]/15 bg-[#120e1d] px-3 py-2 text-xs text-[#c4b5fd]">
                        Repository URL placeholder — the GitHub link for this project will be added
                        once published.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040307]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#a78bfa]">{selectedProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-semibold text-[#f8f7fc]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c4b5fd]/15 bg-[#151122] text-[#e9d5ff] transition-colors hover:border-[#c4b5fd]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] overflow-hidden rounded-xl border border-[#c4b5fd]/12 bg-[#0d0b14]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1b122b] to-[#07060b]">
                  <Code2 className="h-10 w-10 text-[#a78bfa]" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#9288ab]">Overview</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#c4bcd8]">
                  {selectedProject.detailedOverview}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9288ab]">
                  {selectedProject.showFeaturesOnCard ? 'Key Features' : 'Key Focus Areas'}
                </p>
                <ul className="mt-2 space-y-2 text-sm text-[#e2dcf2]">
                  {selectedProject.focusAreas.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#c4b5fd]/12 pt-5">
                <div>
                  <p className="text-xs font-medium text-[#9288ab]">Technologies</p>
                  <p className="mt-1 text-sm font-medium text-[#e9d5ff]">{selectedProject.stack}</p>
                </div>

                {selectedProject.liveDemoUrl || selectedProject.githubUrl ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg lavender-accent-gradient px-4 py-2 text-xs font-semibold text-[#09070f] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#c4b5fd]/20 bg-[#141021] px-4 py-2 text-xs font-medium text-[#d8b4fe] transition-colors hover:border-[#c4b5fd]/40 hover:bg-[#1c162e] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="rounded-lg border border-[#c4b5fd]/20 bg-[#141021] px-4 py-2.5 text-xs font-medium text-[#c4b5fd]">
                    {selectedProject.githubPlaceholderLabel}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
