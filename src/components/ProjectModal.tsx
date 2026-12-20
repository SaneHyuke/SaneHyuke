import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#2C3648] bg-[#11151D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#1F2633] bg-[#0A0C10]">
          <ResilientImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11151D] via-transparent to-black/30" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#0A0C10]/80 text-white backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-[#0A0C10]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <p className="font-mono text-xs text-[#94A3B8]">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.versionOrBranch}</span>
          </p>

          <h2
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl"
          >
            {project.title}
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#A8B4C6]">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[#1F2633] pt-5">
            <h3 className="text-xs font-medium text-[#8B9BB0]">Alvo principal</h3>
            <p className="mt-1 font-mono text-sm text-[#E6ECF5]">{project.target}</p>
          </div>

          <div className="mt-6 border-t border-[#1F2633] pt-5">
            <h3 className="text-xs font-medium text-[#8B9BB0]">Destaques técnicos</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-[#388BFD]">
                    –
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#1F2633] pt-5">
            <h3 className="text-xs font-medium text-[#8B9BB0]">Tecnologias</h3>
            <p className="mt-2 font-mono text-sm text-[#C5D0DF]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2633] pt-6">
            <span className="font-mono text-xs text-[#8B9BB0]">{project.repoSlug}</span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-lg border border-[#2C3648] px-4 py-2 text-sm font-medium text-[#D7E0EC] transition-colors hover:bg-[#161B26] hover:text-white"
              >
                Fechar
              </button>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1F6FEB] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#388BFD]"
              >
                Abrir no GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
