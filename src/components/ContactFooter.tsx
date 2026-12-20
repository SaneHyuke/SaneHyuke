import { ArrowUpRight } from 'lucide-react';
import { PROFILE_META, SOCIAL_LINKS } from '../data/profileData';

interface ContactFooterProps {
  onOpenReadme: () => void;
}

export function ContactFooter({ onOpenReadme }: ContactFooterProps) {
  return (
    <>
      <section
        id="contato"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#1F2633] px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            Contato &amp; Comunidade
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
            Acompanhe builds, projetos de código aberto ou entre em contato pelos canais
            oficiais abaixo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#1F2633] bg-[#11151D] p-5 transition-colors hover:border-[#2C3648] hover:bg-[#161B26]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-[#F1F5FB]">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#6E7D94] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#388BFD]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-mono text-xs text-[#388BFD]">{link.handle}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {link.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#1F2633] bg-[#0A0C10]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#8B9BB0] sm:flex-row sm:items-center lg:px-8">
          <p className="font-mono">© 2026 {PROFILE_META.handle} · Exynos 850 Kernel Lab</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenReadme}
              className="whitespace-nowrap text-[#94A3B8] underline decoration-[#2C3648] underline-offset-4 transition-colors hover:text-[#E6ECF5] hover:decoration-[#1F6FEB]"
            >
              README do perfil
            </button>
            <a
              href="#topo"
              className="whitespace-nowrap text-[#94A3B8] transition-colors hover:text-[#E6ECF5]"
            >
              Voltar ao topo
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
