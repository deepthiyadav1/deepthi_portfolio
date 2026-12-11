import { useState } from 'react';
import {
  Terminal,
  Code2,
  Database,
  Layout,
  Palette,
  Braces,
  Globe,
  BarChart3,
  Brain,
  Cpu,
} from 'lucide-react';
import { TECHNICAL_SKILLS, SkillCategory, SkillItem } from '../data/portfolioData';

type FilterOption = 'All' | SkillCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Programming & Query',
  'Web Development',
  'AI & Data Science',
];

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#c4b5fd]';
  switch (name) {
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'layout':
      return <Layout className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'braces':
      return <Braces className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'brain':
      return <Brain className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('All');

  const filteredSkills =
    selectedFilter === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === selectedFilter);

  return (
    <section id="skills" className="border-b border-[#c4b5fd]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">
              03. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
              Core Languages, Web &amp; AI Foundations
            </h2>
          </div>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#c4b5fd]/12 bg-[#100d19] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(option)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] ${
                    isActive
                      ? 'bg-[#251c3d] text-[#f5f3ff]'
                      : 'text-[#a399bc] hover:text-[#ede9fe]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c4b5fd]/15 bg-[#191329]">
                    <SkillIcon name={skill.iconName} />
                  </div>
                  <span className="text-xs font-medium text-[#9288ab]">{skill.category}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-[#f8f7fc]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b8b0cc]">{skill.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
