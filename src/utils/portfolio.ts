import type {
  EnvironmentConfig,
  GitHubRepoSummary,
  ProjectCategory,
  ProjectItem,
} from '../data/profileData';

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  C: '#1F6FEB',
  'C++': '#2563EB',
  Python: '#38BDF8',
  Kotlin: '#60A5FA',
  Java: '#93C5FD',
  Shell: '#475569',
  Makefile: '#64748B',
  PowerShell: '#334155',
  TypeScript: '#2563EB',
  JavaScript: '#94A3B8',
  HTML: '#6E7D94',
  CSS: '#8A99AE',
};

const FALLBACK_COLORS = ['#1F6FEB', '#60A5FA', '#38BDF8', '#475569', '#64748B', '#334155'];

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  query: string,
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'todos' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.summary,
      project.description,
      project.target,
      project.categoryLabel,
      ...project.technologies,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function computeLanguageDistribution(
  repos: Pick<GitHubRepoSummary, 'language' | 'fork'>[],
  maxItems = 6,
): LanguageStat[] {
  const counts = new Map<string, number>();

  for (const repo of repos) {
    if (repo.fork) {
      continue;
    }
    const lang = repo.language?.trim();
    if (!lang) {
      continue;
    }
    counts.set(lang, (counts.get(lang) ?? 0) + 1);
  }

  const total = Array.from(counts.values()).reduce((sum, value) => sum + value, 0);
  if (total === 0) {
    return [];
  }

  const sorted = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const primary = sorted.slice(0, maxItems);
  const restCount = sorted.slice(maxItems).reduce((sum, [, value]) => sum + value, 0);

  const items: LanguageStat[] = primary.map(([language, count], index) => ({
    language,
    count,
    percentage: Math.round((count / total) * 1000) / 10,
    color: LANGUAGE_COLORS[language] ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length],
  }));

  if (restCount > 0) {
    items.push({
      language: 'Outras',
      count: restCount,
      percentage: Math.round((restCount / total) * 1000) / 10,
      color: '#475569',
    });
  }

  return items;
}

export function sumRepositoryStars(repos: Pick<GitHubRepoSummary, 'stargazers_count'>[]): number {
  return repos.reduce((sum, repo) => sum + Math.max(0, repo.stargazers_count || 0), 0);
}

export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) {
    return '0';
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace('.', ',')}k`;
  }
  return Math.round(value).toString();
}

export function formatDatePtBr(isoString: string | null | undefined): string {
  if (!isoString) {
    return '—';
  }
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '—';
  }
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function buildEnvironmentYaml(config: EnvironmentConfig): string {
  const quoteList = (items: string[]) =>
    `[${items.map((item) => `"${item}"`).join(', ')}]`;

  return [
    '# SaneHyuke@kernel-lab — Ambiente & Alvos Principais',
    `target_soc:     "${config.target_soc}"`,
    `kernel_trees:   ${quoteList(config.kernel_trees)}`,
    `core_projects:  ${quoteList(config.core_projects)}`,
    `primary_stack:  ${quoteList(config.primary_stack)}`,
    `ci_automation:  "${config.ci_automation}"`,
  ].join('\n');
}
