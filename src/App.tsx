import { useEffect, useState } from 'react';
import {
  PROFILE,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndEducationSection } from './components/SkillsAndEducationSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('projects');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<
    PortfolioProject['id'][] | null
  >(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ['projects', 'skills', 'education', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleHighlightProjects = (projectIds: PortfolioProject['id'][]) => {
    setActiveCategory('all');
    setHighlightedProjectIds(projectIds);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <ProjectsSection
          projects={PROJECTS}
          activeCategory={activeCategory}
          highlightedProjectIds={highlightedProjectIds}
          onCategoryChange={setActiveCategory}
          onClearHighlight={() => setHighlightedProjectIds(null)}
          onSelectProject={setSelectedProject}
        />
        <SkillsAndEducationSection onHighlightProjects={handleHighlightProjects} />
        <ContactSection />
      </main>

      <footer className="bg-white border-t border-slate-200/80 py-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.resumePdfPath}
              download="Phanith_Chandu_Mittapalli_Resume.pdf"
              className="hover:text-slate-900 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
