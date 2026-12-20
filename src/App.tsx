import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { GitHubMetricsSection } from './components/GitHubMetricsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ReadmeModal } from './components/ReadmeModal';
import { TechAndArchitectureSection } from './components/TechAndArchitectureSection';
import { PROFILE_META, type ProjectItem } from './data/profileData';
import { useGitHubStats } from './hooks/useGitHubStats';

const MARQUEE_ITEMS = [
  'Samsung Exynos 850',
  'Linux 6.12+ ACK / Vanilla',
  'Ikarios Kernel',
  'Maluma Kitchen IceCream',
  'LUMINUS DSU Loader',
  'GitHub Actions CI',
  'ARM64 Bring-up',
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [readmeOpen, setReadmeOpen] = useState(false);

  const github = useGitHubStats(PROFILE_META.githubUsername);

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#E6ECF5]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#1F6FEB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal">
        <HeroSection
          publicRepoCount={github.profile?.public_repos ?? null}
          githubStatus={github.status}
        />

        {/* Quiet editorial marquee ribbon divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#1F2633] bg-[#0D1016] py-3.5"
        >
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-mono text-xs tracking-wide text-[#8B9BB0]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="text-[#2C3648]">·</span>
              </span>
            ))}
          </div>
        </div>

        <AboutSection />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <TechAndArchitectureSection />

        <GitHubMetricsSection
          status={github.status}
          profile={github.profile}
          repos={github.repos}
          errorMessage={github.errorMessage}
          onRetry={github.refetch}
        />

        <ContactFooter onOpenReadme={() => setReadmeOpen(true)} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ReadmeModal open={readmeOpen} onClose={() => setReadmeOpen(false)} />
    </div>
  );
}
