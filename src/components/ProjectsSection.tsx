import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import type { PortfolioProject, ProjectCategory } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectVisual } from './ProjectVisuals';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  activeCategory: ProjectCategory;
  highlightedProjectIds: PortfolioProject['id'][] | null;
  onCategoryChange: (category: ProjectCategory) => void;
  onClearHighlight: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'fullstack-algorithms', label: 'Full-Stack & Algorithms' },
];

export function ProjectsSection({
  projects,
  activeCategory,
  highlightedProjectIds,
  onCategoryChange,
  onClearHighlight,
  onSelectProject,
}: ProjectsSectionProps) {
  const visibleProjects = filterProjects(projects, activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 mb-2">Selected Engineering Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Machine learning pipelines and algorithmic web systems
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Each repository pairs disciplined evaluation and reproducibility with clean architecture. Open any case study to inspect pipeline stages, repository layout, or run the live 0/1 Knapsack optimizer.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start lg:self-end shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    onCategoryChange(tab.id);
                    onClearHighlight();
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-[background-color,color,box-shadow] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <p data-testid="project-count" className="tabular-nums">
            Showing <span className="font-semibold text-slate-800">{visibleProjects.length}</span> of{' '}
            <span className="font-semibold text-slate-800">{projects.length}</span> documented repositories
          </p>
          {highlightedProjectIds && (
            <button
              type="button"
              onClick={onClearHighlight}
              className="text-blue-700 hover:text-blue-800 font-medium underline underline-offset-4 cursor-pointer"
            >
              Clear skill highlight
            </button>
          )}
        </div>

        <div className="mt-8 space-y-8">
          {visibleProjects.map((project, index) => {
            const isHighlighted = highlightedProjectIds?.includes(project.id);
            return (
              <Reveal key={project.id} delayMs={index * 60}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 rounded-2xl border bg-[#F8FAFC] overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                    isHighlighted
                      ? 'border-blue-400 ring-2 ring-blue-100'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                {/* Visual Diagram Column */}
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200/80 min-h-[260px]">
                  <ProjectVisual projectId={project.id} />
                </div>

                {/* Editorial Content Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                      <span className="font-mono text-blue-700">{project.indexLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-slate-600 max-w-[62ch]">
                      {project.summary}
                    </p>

                    {/* Clean quantitative facts strip */}
                    <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-slate-100">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-display text-base sm:text-lg font-bold text-slate-900 tabular-nums">
                            {metric.value}
                          </p>
                          <p className="text-xs font-medium text-slate-700 mt-0.5">{metric.label}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5 hidden sm:block">{metric.note}</p>
                        </div>
                      ))}
                    </div>

                    {/* Zero-pill clean unboxed technology metadata */}
                    <p className="mt-5 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                      <span className="font-semibold text-slate-700 mr-2">Stack:</span>
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`View Case Study for ${project.title}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <Layers className="w-4 h-4" aria-hidden="true" />
                      View Case Study
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                    >
                      GitHub Repository
                      <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-teal-800 bg-teal-50/70 border border-teal-200/80 rounded-lg hover:bg-teal-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                      >
                        Live Demo
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
