import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_PROJECTS, ENVIRONMENT_CONFIG } from '../data/profileData';
import {
  buildEnvironmentYaml,
  computeLanguageDistribution,
  filterProjects,
  formatCompactNumber,
  formatDatePtBr,
  sumRepositoryStars,
} from './portfolio';

test('filterProjects returns all projects when category is todos and query is empty', () => {
  const result = filterProjects(FEATURED_PROJECTS, 'todos', '');
  assert.equal(result.length, FEATURED_PROJECTS.length);
});

test('filterProjects filters strictly by category', () => {
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'kernel', '').map((p) => p.id),
    ['ikarios-kernel'],
  );
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'desktop', '').map((p) => p.id),
    ['maluma-kitchen'],
  );
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'android', '').map((p) => p.id),
    ['luminus-dsu'],
  );
});

test('filterProjects searches across title, description, and technologies case-insensitively', () => {
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'todos', 'pyside6').map((p) => p.id),
    ['maluma-kitchen'],
  );
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'todos', 'exynos 850').map((p) => p.id),
    ['ikarios-kernel'],
  );
  assert.deepEqual(
    filterProjects(FEATURED_PROJECTS, 'android', 'dsu').map((p) => p.id),
    ['luminus-dsu'],
  );
  assert.equal(filterProjects(FEATURED_PROJECTS, 'kernel', 'kotlin').length, 0);
});

test('computeLanguageDistribution excludes forks and missing languages and sorts descending', () => {
  const dist = computeLanguageDistribution([
    { language: 'C', fork: false },
    { language: 'C', fork: false },
    { language: 'Python', fork: false },
    { language: 'Kotlin', fork: false },
    { language: 'Java', fork: true },
    { language: null, fork: false },
  ]);

  assert.equal(dist.length, 3);
  assert.equal(dist[0].language, 'C');
  assert.equal(dist[0].count, 2);
  assert.equal(dist[0].percentage, 50);
  assert.equal(dist[1].language, 'Kotlin');
  assert.equal(dist[2].language, 'Python');
});

test('computeLanguageDistribution handles empty list safely', () => {
  assert.deepEqual(computeLanguageDistribution([]), []);
  assert.deepEqual(computeLanguageDistribution([{ language: null, fork: false }]), []);
});

test('sumRepositoryStars sums non-negative stars accurately', () => {
  assert.equal(
    sumRepositoryStars([
      { stargazers_count: 14 },
      { stargazers_count: 0 },
      { stargazers_count: -3 },
      { stargazers_count: 26 },
    ]),
    40,
  );
});

test('formatCompactNumber formats small and thousands numbers with Portuguese decimal comma', () => {
  assert.equal(formatCompactNumber(42), '42');
  assert.equal(formatCompactNumber(1250), '1,3k');
  assert.equal(formatCompactNumber(NaN), '0');
});

test('formatDatePtBr handles valid and invalid ISO dates', () => {
  assert.equal(formatDatePtBr('invalid-date'), '—');
  assert.equal(formatDatePtBr(null), '—');
  const formatted = formatDatePtBr('2026-03-15T12:00:00Z');
  assert.match(formatted, /2026/);
});

test('buildEnvironmentYaml produces exact lab config structure', () => {
  const yaml = buildEnvironmentYaml(ENVIRONMENT_CONFIG);
  assert.match(yaml, /# SaneHyuke@kernel-lab/);
  assert.match(yaml, /target_soc:\s+"Samsung Exynos 850 \(exynos3830 \/ ARM64\)"/);
  assert.match(yaml, /kernel_trees:\s+\["Linux 6\.12\+ \(ACK \/ Vanilla\)"\]/);
  assert.match(yaml, /ci_automation:\s+"GitHub Actions/);
});
