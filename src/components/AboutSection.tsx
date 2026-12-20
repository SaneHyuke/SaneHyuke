import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { ENVIRONMENT_CONFIG, PROFILE_META } from '../data/profileData';
import { buildEnvironmentYaml } from '../utils/portfolio';

export function AboutSection() {
  const [copied, setCopied] = useState(false);
  const yamlText = buildEnvironmentYaml(ENVIRONMENT_CONFIG);

  async function handleCopyYaml() {
    try {
      await navigator.clipboard.writeText(yamlText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = yamlText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            Sobre Mim
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#9AA8BC]">
            {PROFILE_META.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 space-y-5 border-t border-[#1F2633] pt-6">
            <div>
              <h3 className="text-xs font-medium text-[#8B9BB0]">Foco atual</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D7E0EC]">
                {PROFILE_META.currentFocus}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-medium text-[#8B9BB0]">Objetivo</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D7E0EC]">
                {PROFILE_META.objective}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[#1F2633] bg-[#0F131A]">
            <div className="flex items-center justify-between gap-4 border-b border-[#1F2633] px-5 py-3">
              <span className="font-mono text-xs text-[#94A3B8]">
                kernel-lab.yaml
              </span>
              <button
                type="button"
                onClick={() => void handleCopyYaml()}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#2C3648] bg-[#161B26] px-3 py-1 text-xs font-medium text-[#D7E0EC] transition-colors hover:border-[#388BFD] hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#388BFD]" aria-hidden="true" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copiar YAML
                  </>
                )}
              </button>
            </div>

            <pre className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-[1.85] text-[#CBD5E1]">
              <code>
                <span className="block text-[#75869E]">
                  # SaneHyuke@kernel-lab — Ambiente &amp; Alvos Principais
                </span>
                <span className="block">
                  <span className="text-[#60A5FA]">target_soc</span>
                  <span className="text-[#75869E]">:     </span>
                  <span className="text-[#E6ECF5]">"{ENVIRONMENT_CONFIG.target_soc}"</span>
                </span>
                <span className="block">
                  <span className="text-[#60A5FA]">kernel_trees</span>
                  <span className="text-[#75869E]">:   </span>
                  <span className="text-[#E6ECF5]">
                    ["{ENVIRONMENT_CONFIG.kernel_trees.join('", "')}"]
                  </span>
                </span>
                <span className="block">
                  <span className="text-[#60A5FA]">core_projects</span>
                  <span className="text-[#75869E]">:  </span>
                  <span className="text-[#E6ECF5]">
                    ["{ENVIRONMENT_CONFIG.core_projects.join('", "')}"]
                  </span>
                </span>
                <span className="block">
                  <span className="text-[#60A5FA]">primary_stack</span>
                  <span className="text-[#75869E]">:  </span>
                  <span className="text-[#E6ECF5]">
                    ["{ENVIRONMENT_CONFIG.primary_stack.join('", "')}"]
                  </span>
                </span>
                <span className="block">
                  <span className="text-[#60A5FA]">ci_automation</span>
                  <span className="text-[#75869E]">:  </span>
                  <span className="text-[#E6ECF5]">"{ENVIRONMENT_CONFIG.ci_automation}"</span>
                </span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
