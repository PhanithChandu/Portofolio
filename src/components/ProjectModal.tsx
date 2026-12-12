import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { DEMO_CROPS, type PortfolioProject } from '../data/portfolioData';
import { solveKnapsackDP, solveKnapsackGreedy } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [capacity, setCapacity] = useState(10);

  useEffect(() => {
    if (!project) return;
    setCapacity(10);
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
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const greedyResult = solveKnapsackGreedy(DEMO_CROPS, capacity);
  const dpResult = solveKnapsackDP(DEMO_CROPS, capacity);
  const yieldDelta = dpResult.totalYield - greedyResult.totalYield;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/35 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-xl flex flex-col overflow-hidden animate-modal-enter"
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#F8FAFC]">
          <div>
            <p className="text-xs font-medium text-slate-500 flex items-center gap-2">
              <span className="font-mono text-blue-700">{project.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
            </p>
            <h2
              id="case-study-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 sm:px-8 py-6 sm:py-8 space-y-8">
          <div>
            <p className="text-base leading-[1.7] text-slate-700">{project.overview}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200/80 py-5">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-700 mt-0.5">{metric.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 0/1 Knapsack Demo specifically for Smart Agriculture */}
          {project.id === 'agriculture' && (
            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Interactive 0/1 Knapsack Comparison
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Adjust farm resource capacity to compare Greedy ratio selection against globally optimal Dynamic Programming.
                  </p>
                </div>

                <div className="shrink-0">
                  <label
                    htmlFor="knapsack-capacity-slider"
                    className="block text-xs font-semibold text-slate-700 mb-1 tabular-nums"
                  >
                    Resource Capacity: <span className="font-mono text-blue-700">{capacity} units</span>
                  </label>
                  <input
                    id="knapsack-capacity-slider"
                    type="range"
                    min={6}
                    max={18}
                    step={1}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-48 accent-blue-700 cursor-pointer"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200/90 rounded-xl p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-800">Greedy Heuristic</p>
                    <span className="font-mono text-xs text-slate-500">O(n log n)</span>
                  </div>
                  <p
                    data-testid="greedy-yield"
                    className="mt-2 font-display text-2xl font-bold text-slate-800 tabular-nums"
                  >
                    {greedyResult.totalYield} yield pts
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                    Resource used: {greedyResult.totalCost} / {capacity} units
                  </p>
                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-700">Selected: </span>
                    {greedyResult.selectedCrops.map((c) => `${c.name} (${c.resourceCost}u)`).join(' · ') || 'None'}
                  </p>
                </div>

                <div className="bg-white border border-blue-200 rounded-xl p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-blue-800">Dynamic Programming</p>
                    <span className="font-mono text-xs text-blue-700">O(n × W)</span>
                  </div>
                  <p
                    data-testid="dp-yield"
                    className="mt-2 font-display text-2xl font-bold text-blue-700 tabular-nums"
                  >
                    {dpResult.totalYield} yield pts
                  </p>
                  <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                    Resource used: {dpResult.totalCost} / {capacity} units
                    {yieldDelta > 0 ? ` · +${yieldDelta} pts over Greedy` : ' · Matches optimal'}
                  </p>
                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-700">Selected: </span>
                    {dpResult.selectedCrops.map((c) => `${c.name} (${c.resourceCost}u)`).join(' · ') || 'None'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Pipeline Stages */}
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
              Architecture &amp; Pipeline Stages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.pipelineStages.map((stage) => (
                <div
                  key={stage.step}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                >
                  <p className="font-mono text-xs font-medium text-blue-700">{stage.step}</p>
                  <h4 className="mt-1 font-display text-base font-semibold text-slate-900">
                    {stage.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Highlights & Repo Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-slate-100">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-3">
                Key Implementation Details
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-blue-700 font-semibold mt-0.5">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-3">
                Repository Structure
              </h3>
              <ul className="space-y-2 font-mono text-xs text-slate-700 bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4">
                {project.repoStructure.map((line) => (
                  <li key={line} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Technologies: </span>
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          {project.disclaimer && (
            <p className="text-xs leading-relaxed text-slate-500 pt-4 border-t border-slate-100">
              Note: {project.disclaimer}
            </p>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 sm:px-8 py-4 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              Open GitHub Repository
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-teal-800 bg-white border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors whitespace-nowrap"
              >
                Launch Live Demo
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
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
