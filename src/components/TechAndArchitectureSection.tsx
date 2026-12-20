import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ARCHITECTURE_NOTES, TECH_GROUPS } from '../data/profileData';

export function TechAndArchitectureSection() {
  const [openNoteId, setOpenNoteId] = useState<string | null>(
    ARCHITECTURE_NOTES[0]?.id ?? null,
  );

  function toggleNote(id: string) {
    setOpenNoteId((current) => (current === id ? null : id));
  }

  return (
    <>
      {/* 02. Tecnologias & Ferramentas */}
      <section
        id="stack"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#1F2633] px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            02. Tecnologias &amp; Ferramentas
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
            Ferramentas utilizadas no dia a dia para bring-up de kernel, construção de
            utilitários multiplataforma e automação contínua de builds.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#1F2633] border-y border-[#1F2633]">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display text-lg font-semibold text-[#F1F5FB]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#8B9BB0]">
                  {group.subtitle}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="font-mono text-sm font-medium text-[#E6ECF5]">
                      {item.name}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                      {item.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 03. Notas de Arquitetura */}
      <section
        id="arquitetura"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#1F2633] px-6 py-20 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            03. Notas de Arquitetura
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
            Exynos 850 bring-up, pipeline de imagens Android e estratégia de testes com
            Dynamic System Updates.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#1F2633] border-y border-[#1F2633]">
          {ARCHITECTURE_NOTES.map((note) => {
            const isOpen = openNoteId === note.id;
            const panelId = `arch-panel-${note.id}`;

            return (
              <div key={note.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleNote(note.id)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:bg-[#11151D]/50"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="font-mono text-sm text-[#388BFD] tabular-nums">
                      {note.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F1F5FB] md:text-xl">
                        {note.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#8B9BB0]">
                        {note.scope}
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8B9BB0] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#E6ECF5]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-8 sm:pl-11"
                  >
                    <p className="max-w-3xl text-[15px] leading-[1.7] text-[#A8B4C6]">
                      {note.summary}
                    </p>

                    <ul className="mt-5 max-w-3xl space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {note.details.map((detail) => (
                        <li key={detail} className="flex gap-3">
                          <span aria-hidden="true" className="font-mono text-[#388BFD]">
                            –
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 font-mono text-xs text-[#8B9BB0]">
                      Componentes: {note.components.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
