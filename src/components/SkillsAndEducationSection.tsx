import { ArrowUpRight } from 'lucide-react';
import { EDUCATION, SKILL_GROUPS, type PortfolioProject } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface SkillsAndEducationSectionProps {
  onHighlightProjects: (projectIds: PortfolioProject['id'][]) => void;
}

export function SkillsAndEducationSection({
  onHighlightProjects,
}: SkillsAndEducationSectionProps) {
  return (
    <>
      {/* Technical Capabilities Section */}
      <section id="skills" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-10 border-b border-slate-200/80">
            <p className="text-sm font-medium text-blue-700 mb-2">Technical Capabilities</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Core engineering stack across machine learning and web systems
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Grounded in Python scientific computing, modern deep-learning libraries, and disciplined software tooling. Select any domain to highlight the repositories that put those skills to work.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal
                key={group.index}
                delayMs={idx * 50}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      <span className="font-mono text-sm font-medium text-blue-700 mr-2.5">
                        {group.index}.
                      </span>
                      {group.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {group.description}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium text-slate-800">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-blue-700 text-xs">
                          —
                        </span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 tabular-nums">
                    Applied in {group.relatedProjectIds.length}{' '}
                    {group.relatedProjectIds.length === 1 ? 'project' : 'projects'}
                  </span>
                  <button
                    type="button"
                    onClick={() => onHighlightProjects(group.relatedProjectIds)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                  >
                    See related projects
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-blue-700 mb-2">Academic Foundation</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Education &amp; coursework
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Undergraduate specialization in Artificial Intelligence &amp; Machine Learning backed by strong secondary foundations in mathematics and sciences.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200/90 border-y border-slate-200/90">
              {EDUCATION.map((entry, idx) => (
                <Reveal
                  key={entry.institution}
                  delayMs={idx * 60}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <p className="font-mono text-sm font-medium text-blue-700 tabular-nums">
                      {entry.period}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{entry.location}</p>
                  </div>

                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {entry.institution}
                      </h3>
                      {entry.score && (
                        <span className="font-mono text-sm font-semibold text-teal-700 tabular-nums">
                          {entry.score}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-700">{entry.credential}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{entry.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
