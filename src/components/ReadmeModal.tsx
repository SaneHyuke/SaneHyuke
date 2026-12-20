import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { ORIGINAL_README_MARKDOWN } from '../data/profileData';

interface ReadmeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReadmeModal({ open, onClose }: ReadmeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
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
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(ORIGINAL_README_MARKDOWN);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = ORIGINAL_README_MARKDOWN;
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

  function handleDownload() {
    const blob = new Blob([ORIGINAL_README_MARKDOWN], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
        aria-labelledby="readme-modal-title"
        className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#2C3648] bg-[#11151D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2633] px-6 py-4">
          <h2
            id="readme-modal-title"
            className="font-mono text-sm font-medium text-[#E6ECF5]"
          >
            SaneHyuke/README.md
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#2C3648] bg-[#161B26] px-3 py-1.5 text-xs font-medium text-[#E6ECF5] transition-colors hover:border-[#388BFD] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Baixar README.md
            </button>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#2C3648] bg-[#161B26] px-3 py-1.5 text-xs font-medium text-[#E6ECF5] transition-colors hover:border-[#388BFD] hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#388BFD]" aria-hidden="true" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copiar Markdown
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar README do perfil"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2C3648] text-[#94A3B8] transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <pre className="overflow-auto p-6 font-mono text-xs leading-[1.7] text-[#CBD5E1]">
          <code>{ORIGINAL_README_MARKDOWN}</code>
        </pre>
      </div>
    </div>
  );
}
