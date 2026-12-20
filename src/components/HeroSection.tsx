import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, HERO_IMAGE, PROFILE_META } from '../data/profileData';
import type { GitHubLoadState } from '../hooks/useGitHubStats';
import { formatCompactNumber } from '../utils/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  publicRepoCount: number | null;
  githubStatus: GitHubLoadState;
}

export function HeroSection({ publicRepoCount, githubStatus }: HeroSectionProps) {
  const repoMetricValue =
    publicRepoCount !== null
      ? formatCompactNumber(publicRepoCount)
      : githubStatus === 'loading'
        ? '...'
        : '—';

  const repoMetricLabel =
    githubStatus === 'ready'
      ? 'Repositórios públicos'
      : githubStatus === 'loading'
        ? 'Consultando GitHub'
        : 'GitHub indisponível';

  return (
    <section id="topo" className="mx-auto max-w-6xl px-6 pt-12 pb-10 lg:px-8 lg:pt-16">
      {/* Split-Screen Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tracking-wide text-[#94A3B8]">
            {PROFILE_META.roleLine.split(' · ').map((role, index, arr) => (
              <span key={role} className="inline-flex items-center gap-2 whitespace-nowrap">
                <span>{role}</span>
                {index < arr.length - 1 && (
                  <span aria-hidden="true" className="text-[#475569]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>

          <h1 className="mt-5 max-w-xl font-display text-[clamp(2.15rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F1F5FB]">
            {PROFILE_META.heroHeadline}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-[1.7] text-[#9AA8BC] md:text-[17px]">
            {PROFILE_META.heroLead}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#projetos"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#1F6FEB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#388BFD]"
            >
              Ver projetos
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#C5D0DF] underline decoration-[#2C3648] underline-offset-8 transition-colors hover:text-white hover:decoration-[#1F6FEB]"
            >
              Perfil no GitHub
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1F2633] bg-[#11151D] lg:h-full lg:min-h-[400px]">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="Exynos 850 · exynos3830 · ARM64"
              loading="eager"
              className="h-full w-full object-cover"
              containerClassName="relative h-full w-full overflow-hidden bg-[#11151D]"
            />
          </div>
        </div>
      </div>

      {/* Full-width 4-column key metadata strip below the hero split */}
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-[#1F2633] py-7 lg:grid-cols-4">
        <div>
          <dt className="text-xs font-medium text-[#8B9BB0]">Plataforma alvo</dt>
          <dd className="mt-1.5 font-mono text-lg font-medium tracking-tight text-[#E6ECF5] tabular-nums md:text-xl">
            exynos3830
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#8B9BB0]">Árvore de kernel</dt>
          <dd className="mt-1.5 font-mono text-lg font-medium tracking-tight text-[#E6ECF5] tabular-nums md:text-xl">
            Linux 6.12+
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#8B9BB0]">Projetos em destaque</dt>
          <dd className="mt-1.5 font-mono text-lg font-medium tracking-tight text-[#E6ECF5] tabular-nums md:text-xl">
            {FEATURED_PROJECTS.length}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-[#8B9BB0]">{repoMetricLabel}</dt>
          <dd className="mt-1.5 font-mono text-lg font-medium tracking-tight text-[#E6ECF5] tabular-nums md:text-xl">
            {repoMetricValue}
          </dd>
        </div>
      </dl>
    </section>
  );
}
