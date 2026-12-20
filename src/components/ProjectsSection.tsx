import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profileData';
import { filterProjects } from '../utils/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'kernel', label: 'Kernel' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'android', label: 'Android' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterProjects(FEATURED_PROJECTS, category, query),
    [category, query],
  );

  const isDefaultBento = category === 'todos' && query.trim() === '' && filtered.length === 3;

  function clearFilters() {
    setCategory('todos');
    setQuery('');
  }

  return (
    <section
      id="projetos"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#1F2633] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            01. Projetos em Destaque
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
            Três frentes centrais de código aberto: bring-up de kernel Linux, manipulação de
            partições desktop e utilitários Android nativos.
          </p>
        </div>

        {/* Interactive segmented filter tabs + quiet search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#1F2633] bg-[#11151D] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#1F6FEB] text-white'
                      : 'text-[#94A3B8] hover:text-[#E6ECF5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <label htmlFor="project-search" className="sr-only">
              Filtrar projetos por nome ou tecnologia
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6E7D94]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar projeto..."
              className={`h-[42px] w-full rounded-lg border border-[#1F2633] bg-[#11151D] pl-9 text-sm text-[#E6ECF5] placeholder-[#6E7D94] transition-colors focus:border-[#388BFD] focus:outline-none sm:w-56 ${
                query ? 'pr-9' : 'pr-3.5'
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca de projetos"
                className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#94A3B8] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#1F2633] bg-[#11151D] px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-[#E6ECF5]">
            Nenhum projeto encontrado para esse filtro.
          </p>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Tente outro termo como Exynos, PySide6, Kotlin ou limpe a seleção atual.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[42px] items-center rounded-lg border border-[#2C3648] bg-[#161B26] px-5 py-2 text-sm font-medium text-[#E6ECF5] transition-colors hover:border-[#388BFD] hover:text-white"
          >
            Limpar filtros
          </button>
        </div>
      ) : isDefaultBento ? (
        <div className="mt-12 space-y-6">
          {/* Primary wide editorial feature: Ikarios Kernel */}
          <article className="group grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#1F2633] bg-[#11151D] transition-colors hover:border-[#2C3648] lg:grid-cols-12">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#0D1016] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]">
              <ResilientImage
                src={filtered[0].imageUrl}
                alt={filtered[0].imageAlt}
                fallbackTitle={filtered[0].title}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
              <div>
                <p className="font-mono text-xs text-[#94A3B8]">
                  <span>{filtered[0].categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{filtered[0].versionOrBranch}</span>
                </p>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] lg:text-[28px]">
                  {filtered[0].title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#9AA8BC]">
                  {filtered[0].summary}
                </p>

                <p className="mt-5 font-mono text-xs text-[#8B9BB0]">
                  {filtered[0].technologies.slice(0, 4).join(' · ')}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#1F2633] pt-5">
                <button
                  type="button"
                  onClick={() => onSelectProject(filtered[0])}
                  className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg bg-[#1F6FEB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#388BFD]"
                >
                  Ver detalhes
                </button>
                <a
                  href={filtered[0].repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap text-sm font-medium text-[#CBD5E1] transition-colors hover:text-white"
                >
                  Repositório
                  <ArrowUpRight className="h-4 w-4 text-[#8B9BB0]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Secondary balanced 2-column row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.slice(1).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      )}
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#1F2633] bg-[#11151D] transition-colors hover:border-[#2C3648]">
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#1F2633] bg-[#0D1016]">
        <ResilientImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono text-xs text-[#94A3B8]">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.versionOrBranch}</span>
          </p>

          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#F1F5FB]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-[1.68] text-[#9AA8BC]">
            {project.summary}
          </p>

          <p className="mt-4 font-mono text-xs text-[#8B9BB0]">
            {project.technologies.slice(0, 4).join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#1F2633] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[38px] items-center whitespace-nowrap rounded-lg border border-[#2C3648] bg-[#161B26] px-4 py-1.5 text-sm font-medium text-[#E6ECF5] transition-colors hover:border-[#388BFD] hover:text-white"
          >
            Ver detalhes
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap text-sm font-medium text-[#CBD5E1] transition-colors hover:text-white"
          >
            Repositório
            <ArrowUpRight className="h-4 w-4 text-[#8B9BB0]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
