export type ProjectCategory = 'todos' | 'kernel' | 'desktop' | 'android';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'todos'>;
  categoryLabel: string;
  summary: string;
  description: string;
  target: string;
  versionOrBranch: string;
  repoUrl: string;
  repoSlug: string;
  technologies: string[];
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface TechGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface ArchitectureNote {
  id: string;
  index: string;
  title: string;
  scope: string;
  summary: string;
  details: string[];
  components: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  description: string;
  href: string;
}

export interface EnvironmentConfig {
  target_soc: string;
  kernel_trees: string[];
  core_projects: string[];
  primary_stack: string[];
  ci_automation: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubProfileData {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_exynos_lab_1797792977216.jpg',
  alt: 'Fotografia macro de processador mobile ARM64 montado em PCB preta com trilhas de cobre e iluminação direcional azul cobalto',
};

export const PROFILE_META = {
  handle: 'SaneHyuke',
  githubUsername: 'SaneHyuke',
  githubUrl: 'https://github.com/SaneHyuke',
  roleLine: 'Dev · Maintainer · Porter OneUI',
  heroKicker: 'Sistemas de baixo nível · Samsung Exynos 850',
  heroHeadline: 'Engenharia Android do kernel às ferramentas abertas',
  heroLead:
    'Bring-up de kernels Linux 6.12+ (ACK / Vanilla) para exynos3830, desenvolvimento de ROM Kitchens multiplataforma e utilitários nativos para a comunidade Android.',
  aboutParagraphs: [
    'Atuo como desenvolvedor, maintainer e porter OneUI focado em sistemas de baixo nível no ecossistema Android, engenharia de software e automação de builds.',
    'Meu trabalho principal concentra-se no bring-up e port de kernels Linux modernos para dispositivos Samsung equipados com chipset Exynos 850 (exynos3830), além de ferramentas desktop e aplicativos nativos em código aberto.',
  ],
  currentFocus:
    'Bring-up de Kernels Linux 6.12+ (Exynos 850), port de ROMs customizadas e automação de build.',
  objective:
    'Entregar suporte de software moderno, estável e ferramentas abertas para a comunidade Android.',
};

export const ENVIRONMENT_CONFIG: EnvironmentConfig = {
  target_soc: 'Samsung Exynos 850 (exynos3830 / ARM64)',
  kernel_trees: ['Linux 6.12+ (ACK / Vanilla)'],
  core_projects: ['Ikarios Kernel', 'Maluma Kitchen IceCream', 'LUMINUS DSU Loader'],
  primary_stack: ['C', 'Python / PySide6', 'Kotlin', 'Java', 'Shell'],
  ci_automation: 'GitHub Actions (Automated Kernel & ROM Builds)',
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'ikarios-kernel',
    title: 'Ikarios Kernel 6.12',
    shortTitle: 'Ikarios Kernel',
    category: 'kernel',
    categoryLabel: 'Kernel Linux',
    summary:
      'Port de Kernel Linux 6.12.x (Vanilla / ACK) com foco em bring-up moderno para o Samsung Galaxy A12s (SM-A127F / Exynos 850).',
    description:
      'Iniciativa de engenharia reversa, adaptação de device trees e migração de drivers de hardware para aproximar o Galaxy A12s (exynos3830) das árvores Linux 6.12+ Vanilla e Android Common Kernel (ACK), mantendo estabilidade e automação via GitHub Actions.',
    target: 'Galaxy A12s (SM-A127F) · Exynos 850 / ARM64',
    versionOrBranch: 'Linux 6.12.x ACK / Vanilla',
    repoUrl: 'https://github.com/SaneHyuke/android_kernel_samsung_a12s-6.12',
    repoSlug: 'SaneHyuke/android_kernel_samsung_a12s-6.12',
    technologies: ['C', 'Linux Kernel', 'ARM64', 'Device Tree', 'Shell'],
    highlights: [
      'Adaptação progressiva de device trees e bindings para exynos3830',
      'Correções de compatibilidade de drivers de hardware em árvores 6.12+',
      'Fluxo de compilação automatizado com GitHub Actions',
    ],
    imageUrl: '/src/assets/images/project_ikarios_kernel_1797792977932.jpg',
    imageAlt: 'Placa lógica de smartphone preta fosca e silício exposto sobre alumínio escuro escovado',
  },
  {
    id: 'maluma-kitchen',
    title: 'Maluma Kitchen IceCream',
    shortTitle: 'Maluma Kitchen',
    category: 'desktop',
    categoryLabel: 'Desktop & ROM Kitchen',
    summary:
      'Android ROM Kitchen multiplataforma (v1.0.0) com interface desktop moderna para extração, repacking e manipulação segura de partições.',
    description:
      'Ferramenta desktop construída em Python e PySide6 (Qt) projetada para simplificar o fluxo de trabalho de porters e maintainers Android, oferecendo operações seguras em imagens super, vendor_boot, erofs e ext4 em múltiplos sistemas operacionais.',
    target: 'Multiplataforma (Linux / Windows)',
    versionOrBranch: 'v1.0.0',
    repoUrl: 'https://github.com/SaneHyuke/Maluma_Kitchen_IceCream',
    repoSlug: 'SaneHyuke/Maluma_Kitchen_IceCream',
    technologies: ['Python', 'PySide6', 'Qt', 'EROFS', 'EXT4'],
    highlights: [
      'Extração e repacking estruturado de partições super e vendor_boot',
      'Suporte seguro para sistemas de arquivos erofs e ext4',
      'Interface gráfica multiplataforma orientada a fluxo de portabilidade',
    ],
    imageUrl: '/src/assets/images/project_maluma_kitchen_1797792978909.jpg',
    imageAlt: 'Camadas de alumínio anodizado preto e vidro fumê empilhadas representando partições modulares de sistema',
  },
  {
    id: 'luminus-dsu',
    title: 'LUMINUS DSU Loader',
    shortTitle: 'LUMINUS DSU',
    category: 'android',
    categoryLabel: 'Utilitário Android',
    summary:
      'Utilitário Android moderno para instalação simplificada, gerenciamento e boot de imagens GSI via Dynamic System Updates.',
    description:
      'Aplicativo nativo em Kotlin criado para testar e inicializar Generic System Images (GSI) usando a API nativa Dynamic System Updates do Android, permitindo experimentação rápida sem modificar permanentemente o sistema instalado no dispositivo.',
    target: 'Dispositivos Android com suporte a DSU',
    versionOrBranch: 'Android · Kotlin',
    repoUrl: 'https://github.com/SaneHyuke/luminus-loader',
    repoSlug: 'SaneHyuke/luminus-loader',
    technologies: ['Kotlin', 'Android', 'DSU', 'GSI'],
    highlights: [
      'Boot ágil de imagens GSI via Dynamic System Updates',
      'Experiência não destrutiva sem alterações permanentes nas partições base',
      'Gerenciamento simplificado de instalações temporárias de sistema',
    ],
    imageUrl: '/src/assets/images/project_luminus_dsu_1797792979513.jpg',
    imageAlt: 'Smartphone escuro sem bordas sobre grafite escovado com reflexo azul cobalto sutil',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'systems-kernel',
    title: 'Sistemas & Kernel',
    subtitle: 'Programação de baixo nível, adaptação de árvores e scripts de build.',
    items: [
      { name: 'C', role: 'Drivers, subsistemas e código de kernel Linux' },
      { name: 'Linux', role: 'Bring-up ACK / Vanilla e ambiente de compilação ARM64' },
      { name: 'Shell Script', role: 'Automação de toolchain, empacotamento e rotinas de CI' },
    ],
  },
  {
    id: 'android-desktop',
    title: 'Android & Desktop',
    subtitle: 'Ferramentas multiplataforma, manipulação de imagens e apps nativos.',
    items: [
      { name: 'Python', role: 'Core de extração, repacking e utilitários de automação' },
      { name: 'PySide6', role: 'Interface desktop Qt moderna no Maluma Kitchen IceCream' },
      { name: 'Kotlin', role: 'Desenvolvimento nativo Android no LUMINUS DSU Loader' },
      { name: 'Java', role: 'Manutenção e interoperabilidade no ecossistema Android' },
      { name: 'Android', role: 'Port OneUI, DSU/GSI e estrutura de partições dinâmicas' },
    ],
  },
  {
    id: 'ci-automation',
    title: 'CI/CD & Automação',
    subtitle: 'Pipelines reproduzíveis para compilação contínua de kernels e ROMs.',
    items: [
      { name: 'GitHub Actions', role: 'Builds automatizados de kernel e empacotamento de artefatos' },
      { name: 'Git', role: 'Controle de patches, rebases de árvores e histórico de commits' },
    ],
  },
];

export const ARCHITECTURE_NOTES: ArchitectureNote[] = [
  {
    id: 'kernel-porting',
    index: '01',
    title: 'Kernel Porting (ACK / Vanilla) no Exynos 850',
    scope: 'exynos3830 · SM-A127F · Linux 6.12+',
    summary:
      'Adaptação de device trees, drivers de hardware e patches de compatibilidade para manter o Galaxy A12s alinhado às árvores Linux 6.12+.',
    details: [
      'Revisão de DTS/DTSI para mapear clocks, barramentos e periféricos do chipset Samsung Exynos 850 (exynos3830) em conformidade com o kernel moderno.',
      'Manutenção de patches focados em estabilidade de subsistemas e compatibilidade com ferramentas de build ARM64.',
      'Integração contínua via GitHub Actions para validar compilação de árvores Vanilla e Android Common Kernel.',
    ],
    components: ['Device Tree (DTS)', 'Drivers ARM64', 'ACK / Vanilla 6.12+', 'GitHub Actions'],
  },
  {
    id: 'rom-kitchens',
    index: '02',
    title: 'ROM Kitchens & Manipulação de Partições',
    scope: 'Python · PySide6 · Qt',
    summary:
      'Engenharia de ferramentas desktop multiplataforma para extração, inspeção e repacking seguro de imagens de sistema Android.',
    details: [
      'Abstração segura para operações sobre contêineres super e partições dinâmicas sem perda de metadados críticos.',
      'Tratamento estruturado de imagens vendor_boot e sistemas de arquivos somente leitura ou extensíveis (erofs e ext4).',
      'Interface gráfica desacoplada construída em PySide6 para tornar tarefas repetitivas de port OneUI previsíveis e rápidas.',
    ],
    components: ['super', 'vendor_boot', 'erofs', 'ext4'],
  },
  {
    id: 'dsu-pipeline',
    index: '03',
    title: 'Dynamic System Updates (DSU)',
    scope: 'Kotlin · Android · GSI',
    summary:
      'Desenvolvimento nativo para boot ágil de imagens GSI via DSU, evitando alterações permanentes nas partições do dispositivo.',
    details: [
      'Fluxo guiado em Kotlin para instalar e gerenciar sessões temporárias de Generic System Images diretamente pelo Android.',
      'Permite validar comportamentos de sistema e testes de compatibilidade com retorno imediato ao ambiente original no próximo reboot.',
      'Reduz o risco operacional para maintainers e entusiastas durante ciclos rápidos de teste.',
    ],
    components: ['API DSU', 'GSI', 'Kotlin nativo', 'Testes não destrutivos'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@SaneHyuke',
    description: 'Repositórios públicos, árvores de kernel e releases abertos.',
    href: 'https://github.com/SaneHyuke',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@SaneHyuke',
    description: 'Contato direto para dúvidas técnicas, colaboração e comunidade.',
    href: 'https://t.me/SaneHyuke',
  },
  {
    id: 'pegasusos',
    label: 'PegasusOS',
    handle: '@PegasusOS',
    description: 'Canal oficial de atualizações, builds e notícias do projeto.',
    href: 'https://t.me/PegasusOS',
  },
  {
    id: 'creatorflix',
    label: 'CreatorFlix',
    handle: 'creatorflix.com.br',
    description: 'Conteúdo e projetos publicados na plataforma CreatorFlix.',
    href: 'https://creatorflix.com.br',
  },
];

export const ORIGINAL_README_MARKDOWN = `<div align="center">
  <img src="https://github.com/SaneHyuke/SaneHyuke/raw/master/assets/logo-sanehyuke-banner.png" width="600" alt="Banner SaneHyuke" />

  <h3>Dev · Maintainer · Porter OneUI</h3>

  <a href="https://t.me/SaneHyuke"><img src="https://img.shields.io/badge/Telegram-2AABEE?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://t.me/PegasusOS"><img src="https://img.shields.io/badge/PegasusOS-1F6FEB?style=for-the-badge&logo=telegram&logoColor=white" alt="PegasusOS" /></a>
  <a href="https://creatorflix.com.br"><img src="https://img.shields.io/badge/CreatorFlix-FF6B00?style=for-the-badge&logo=youtube&logoColor=white" alt="CreatorFlix" /></a>
  <img src="https://komarev.com/ghpvc/?username=SaneHyuke&label=Visitas&color=1F6FEB&style=for-the-badge" alt="Profile Views" />
</div>

---

## 👨‍💻 Sobre Mim

Dev, Maintainer e Porter OneUI focado em **sistemas de baixo nível** no ecossistema Android, engenharia de software e automação. Atuo principalmente no **bring-up e port de Kernels Linux modernos (ACK / Vanilla)** para dispositivos Samsung com chipset **Exynos 850 (exynos3830)**, além do desenvolvimento de **ROM Kitchens multiplataforma** e utilitários nativos para a comunidade.

- 🎯 **Foco atual:** Bring-up de Kernels Linux 6.12+ (Exynos 850), port de ROMs customizadas e automação de build.
- 🚀 **Objetivo:** Entregar suporte de software moderno, estável e ferramentas abertas para a comunidade Android.

\`\`\`yaml
# SaneHyuke@kernel-lab — Ambiente & Alvos Principais
target_soc:     "Samsung Exynos 850 (exynos3830 / ARM64)"
kernel_trees:   ["Linux 6.12+ (ACK / Vanilla)"]
core_projects:  ["Ikarios Kernel", "Maluma Kitchen IceCream", "LUMINUS DSU Loader"]
primary_stack:  ["C", "Python / PySide6", "Kotlin", "Java", "Shell"]
ci_automation:  "GitHub Actions (Automated Kernel & ROM Builds)"
\`\`\`

---

## 🚀 Projetos em Destaque

| Projeto | Descrição | Tecnologias |
|---|---|---|
| [**Ikarios Kernel 6.12**](https://github.com/SaneHyuke/android_kernel_samsung_a12s-6.12) | Port de Kernel Linux 6.12.x (Vanilla / ACK) com foco em bring-up moderno para o Samsung Galaxy A12s (\`SM-A127F\` / Exynos 850). | \`C\` · \`Linux Kernel\` · \`ARM64\` |
| [**Maluma Kitchen IceCream**](https://github.com/SaneHyuke/Maluma_Kitchen_IceCream) | Android ROM Kitchen multiplataforma (v1.0.0) com interface desktop moderna para extração, repacking e manipulação segura de partições. | \`Python\` · \`PySide6\` · \`Qt\` |
| [**LUMINUS DSU Loader**](https://github.com/SaneHyuke/luminus-loader) | Utilitário Android moderno para instalação simplificada, gerenciamento e boot de imagens GSI via Dynamic System Updates. | \`Kotlin\` · \`Android\` · \`DSU\` |

---

## 🧰 Tecnologias & Ferramentas

<table>
  <tr>
    <td width="180"><strong>Sistemas &amp; Kernel</strong></td>
    <td>
      <img src="https://img.shields.io/badge/C-00599C?style=for-the-badge&logo=c&logoColor=white" alt="C" />
      <img src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux" />
      <img src="https://img.shields.io/badge/Shell_Script-121011?style=for-the-badge&logo=gnu-bash&logoColor=white" alt="Shell Script" />
    </td>
  </tr>
  <tr>
    <td width="180"><strong>Android &amp; Desktop</strong></td>
    <td>
      <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
      <img src="https://img.shields.io/badge/PySide6-41CD52?style=for-the-badge&logo=qt&logoColor=white" alt="PySide6" />
      <img src="https://img.shields.io/badge/Kotlin-0095D5?style=for-the-badge&logo=kotlin&logoColor=white" alt="Kotlin" />
      <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java" />
      <img src="https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=black" alt="Android" />
    </td>
  </tr>
  <tr>
    <td width="180"><strong>CI/CD &amp; Automação</strong></td>
    <td>
      <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white" alt="GitHub Actions" />
      <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git" />
    </td>
  </tr>
</table>

---

<details>
  <summary><strong>Notas de Arquitetura: Exynos 850 Bring-up &amp; Pipeline Android</strong></summary>

- **Kernel Porting (ACK / Vanilla):** Adaptação de device trees, drivers de hardware e patches de compatibilidade para manter o Galaxy A12s (\`exynos3830\`) alinhado às árvores Linux 6.12+.
- **ROM Kitchens &amp; Partições:** Engenharia de ferramentas desktop em \`Python + PySide6\` para manipulação segura de imagens \`super\`, \`vendor_boot\`, \`erofs\` e \`ext4\` multiplataforma.
- **DSU:** Desenvolvimento nativo em \`Kotlin\` para boot ágil de GSIs via Dynamic System Updates, sem alterações permanentes no dispositivo.

</details>

---

## 📊 Métricas no GitHub

<div align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fusers%2FSaneHyuke&query=public_repos&label=Reposit%C3%B3rios%20p%C3%BAblicos&color=1F6FEB&style=for-the-badge" alt="Repositórios públicos" />
</div>

<div align="center">
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=SaneHyuke&theme=github_dark" alt="GitHub Stats" />
  <img width="490" src="https://streak-stats.demolab.com?user=SaneHyuke&theme=github-dark-blue&hide_border=true&background=0D1117" alt="GitHub Streak" />
</div>`;
