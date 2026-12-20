import { useMemo } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import {
  PROFILE_META,
  type GitHubProfileData,
  type GitHubRepoSummary,
} from '../data/profileData';
import type { GitHubLoadState } from '../hooks/useGitHubStats';
import {
  computeLanguageDistribution,
  formatCompactNumber,
  formatDatePtBr,
  sumRepositoryStars,
} from '../utils/portfolio';

interface GitHubMetricsSectionProps {
  status: GitHubLoadState;
  profile: GitHubProfileData | null;
  repos: GitHubRepoSummary[];
  errorMessage: string | null;
  onRetry: () => void;
}

export function GitHubMetricsSection({
  status,
  profile,
  repos,
  errorMessage,
  onRetry,
}: GitHubMetricsSectionProps) {
  const languages = useMemo(() => computeLanguageDistribution(repos), [repos]);
  const totalStars = useMemo(() => sumRepositoryStars(repos), [repos]);
  const recentRepos = useMemo(() => repos.slice(0, 6), [repos]);

  const memberYear = useMemo(() => {
    if (!profile?.created_at) {
      return '—';
    }
    const year = new Date(profile.created_at).getFullYear();
    return Number.isNaN(year) ? '—' : String(year);
  }, [profile]);

  return (
    <section
      id="metricas"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#1F2633] px-6 py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5FB] md:text-3xl">
            04. Métricas no GitHub
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
            Dados públicos consultados diretamente na API do GitHub para{' '}
            <span className="font-mono text-[#CBD5E1]">@{PROFILE_META.githubUsername}</span>.
          </p>
        </div>

        <a
          href={PROFILE_META.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] w-fit items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#CBD5E1] underline decoration-[#2C3648] underline-offset-8 transition-colors hover:text-white hover:decoration-[#1F6FEB]"
        >
          Ver perfil completo
          <ArrowUpRight className="h-4 w-4 text-[#8B9BB0]" aria-hidden="true" />
        </a>
      </div>

      {status === 'loading' && (
        <div
          className="mt-10 grid grid-cols-2 gap-6 rounded-xl border border-[#1F2633] bg-[#11151D] p-6 lg:grid-cols-4"
          aria-live="polite"
        >
          {['Repositórios públicos', 'Seguidores', 'Estrelas nos repos', 'No GitHub desde'].map(
            (label) => (
              <div key={label}>
                <p className="text-xs text-[#8B9BB0]">{label}</p>
                <div className="mt-3 h-7 w-16 animate-pulse rounded bg-[#1F2633]" />
              </div>
            ),
          )}
        </div>
      )}

      {status === 'error' && (
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-xl border border-[#1F2633] bg-[#11151D] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-base font-semibold text-[#F1F5FB]">
              Dados ao vivo temporariamente indisponíveis
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
              {errorMessage ?? 'Não foi possível alcançar api.github.com no momento.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#2C3648] bg-[#161B26] px-4 py-2 text-sm font-medium text-[#E6ECF5] transition-colors hover:border-[#388BFD] hover:text-white"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Tentar novamente
          </button>
        </div>
      )}

      {status === 'ready' && profile && (
        <div className="mt-10 space-y-10">
          {/* 4-column tabular KPI row */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-xl border border-[#1F2633] bg-[#11151D] p-6 lg:grid-cols-4 lg:p-8">
            <div>
              <dt className="text-xs font-medium text-[#8B9BB0]">Repositórios públicos</dt>
              <dd className="mt-2 font-mono text-2xl font-medium text-[#F1F5FB] tabular-nums md:text-3xl">
                {formatCompactNumber(profile.public_repos)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#8B9BB0]">Seguidores</dt>
              <dd className="mt-2 font-mono text-2xl font-medium text-[#F1F5FB] tabular-nums md:text-3xl">
                {formatCompactNumber(profile.followers)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#8B9BB0]">Estrelas nos repos</dt>
              <dd className="mt-2 font-mono text-2xl font-medium text-[#F1F5FB] tabular-nums md:text-3xl">
                {formatCompactNumber(totalStars)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#8B9BB0]">No GitHub desde</dt>
              <dd className="mt-2 font-mono text-2xl font-medium text-[#F1F5FB] tabular-nums md:text-3xl">
                {memberYear}
              </dd>
            </div>
          </dl>

          {/* Language distribution native SVG bar */}
          {languages.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-[#8B9BB0]">
                Distribuição de linguagens (repositórios próprios)
              </h3>
              <div
                className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-[#161B26]"
                role="img"
                aria-label={`Linguagens mais usadas: ${languages
                  .map((l) => `${l.language} ${l.percentage}%`)
                  .join(', ')}`}
              >
                {languages.map((lang) => (
                  <div
                    key={lang.language}
                    style={{
                      width: `${Math.max(lang.percentage, 2)}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.language}: ${lang.percentage}% (${lang.count})`}
                    className="h-full border-r border-[#0A0C10] last:border-r-0"
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-xs">
                {languages.map((lang) => (
                  <span key={lang.language} className="inline-flex items-center gap-2 text-[#CBD5E1]">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-mono">{lang.language}</span>
                    <span className="font-mono text-[#8B9BB0] tabular-nums">
                      {lang.percentage.toFixed(1).replace('.', ',')}%
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recent public repositories table */}
          {recentRepos.length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-[#8B9BB0]">
                Repositórios atualizados recentemente
              </h3>
              <div className="mt-3 overflow-x-auto border-t border-[#1F2633]">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#1F2633] text-xs font-medium text-[#8B9BB0]">
                      <th scope="col" className="py-3 pr-4">
                        Repositório
                      </th>
                      <th scope="col" className="py-3 px-4">
                        Linguagem
                      </th>
                      <th scope="col" className="py-3 px-4 text-right">
                        Estrelas
                      </th>
                      <th scope="col" className="py-3 pl-4 text-right">
                        Atualizado
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2633]">
                    {recentRepos.map((repo) => (
                      <tr
                        key={repo.id}
                        className="transition-colors hover:bg-[#11151D]/60"
                      >
                        <td className="py-3.5 pr-4">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#E6ECF5] hover:text-[#388BFD]"
                          >
                            {repo.name}
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#6E7D94]" aria-hidden="true" />
                          </a>
                          {repo.description && (
                            <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-[#8B9BB0]">
                              {repo.description}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs text-[#94A3B8]">
                          {repo.language ?? '—'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-xs text-[#CBD5E1] tabular-nums">
                          {repo.stargazers_count}
                        </td>
                        <td className="py-3.5 pl-4 text-right font-mono text-xs text-[#8B9BB0] tabular-nums">
                          {formatDatePtBr(repo.updated_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
