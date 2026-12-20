import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/profileData';

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#stack', label: 'Stack' },
  { href: '#arquitetura', label: 'Arquitetura' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2633] bg-[#0A0C10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#topo"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#E6ECF5] transition-colors hover:text-white"
        >
          {PROFILE_META.handle}
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#94A3B8] underline-offset-8 transition-colors hover:text-[#E6ECF5] hover:underline hover:decoration-[#1F6FEB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contato"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#1F6FEB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#388BFD] md:inline-flex"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1F2633] text-[#E6ECF5] transition-colors hover:border-[#2C3648] hover:bg-[#11151D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação móvel"
          className="border-t border-[#1F2633] bg-[#0A0C10] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#C5D0DF] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1F6FEB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#388BFD]"
            >
              Contato
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
