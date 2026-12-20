import { useCallback, useEffect, useState } from 'react';
import type { GitHubProfileData, GitHubRepoSummary } from '../data/profileData';

export type GitHubLoadState = 'loading' | 'ready' | 'error';

export interface UseGitHubStatsResult {
  status: GitHubLoadState;
  profile: GitHubProfileData | null;
  repos: GitHubRepoSummary[];
  errorMessage: string | null;
  refetch: () => void;
}

const REQUEST_TIMEOUT_MS = 8000;

export function useGitHubStats(username: string): UseGitHubStatsResult {
  const [status, setStatus] = useState<GitHubLoadState>('loading');
  const [profile, setProfile] = useState<GitHubProfileData | null>(null);
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const refetch = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    async function load() {
      setStatus('loading');
      setErrorMessage(null);

      try {
        const headers: HeadersInit = {
          Accept: 'application/vnd.github+json',
        };

        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
            {
              headers,
              signal: controller.signal,
            },
          ),
        ]);

        if (!profileRes.ok) {
          if (profileRes.status === 403 || profileRes.status === 429) {
            throw new Error('Limite temporário de requisições da API pública do GitHub atingido.');
          }
          throw new Error('Não foi possível consultar os dados públicos do GitHub neste momento.');
        }

        const profileJson = (await profileRes.json()) as GitHubProfileData;
        const reposJson = reposRes.ok
          ? ((await reposRes.json()) as GitHubRepoSummary[])
          : [];

        if (!controller.signal.aborted) {
          setProfile(profileJson);
          setRepos(Array.isArray(reposJson) ? reposJson : []);
          setStatus('ready');
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Falha de rede ao consultar a API pública do GitHub.';
        setErrorMessage(message);
        setStatus('error');
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void load();

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [username, attempt]);

  return { status, profile, repos, errorMessage, refetch };
}
