<div align="center">
  <img src="assets/logo-sanehyuke-banner.png" width="100%" alt="Banner SaneHyuke" />

  <a href="https://t.me/SaneHyuke"><img src="https://img.shields.io/badge/Telegram-161C27?style=flat-square&logo=telegram&logoColor=E6EDF3&labelColor=2F81F7" alt="Telegram" /></a>
  <a href="https://t.me/ProjectPegasusOS"><img src="https://img.shields.io/badge/PegasusOS-161C27?style=flat-square&logo=telegram&logoColor=E6EDF3&labelColor=2F81F7" alt="PegasusOS" /></a>
  <a href="https://creatorflix.com.br"><img src="https://img.shields.io/badge/CreatorFlix-161C27?style=flat-square&logo=youtube&logoColor=E6EDF3&labelColor=2F81F7" alt="CreatorFlix" /></a>
  <img src="https://komarev.com/ghpvc/?username=SaneHyuke&label=Visitas&color=2F81F7&style=flat-square" alt="Visitas ao perfil" />

  <sub>[Sobre](#sobre) &nbsp;·&nbsp; [Projetos](#projetos-em-destaque) &nbsp;·&nbsp; [Stack](#tecnologias--ferramentas) &nbsp;·&nbsp; [Arquitetura](#notas-de-arquitetura) &nbsp;·&nbsp; [Métricas](#métricas-no-github)</sub>
</div>

---

## Sobre

Engenharia de sistemas Android de baixo nível com foco no bring-up e port de Kernels Linux modernos (ACK / Vanilla) para Samsung Exynos 850 (exynos3830), ROM Kitchens multiplataforma e utilitários nativos.

- **Foco atual:** Bring-up de Kernels Linux 6.12+ (Exynos 850), port de ROMs customizadas sobre a base 7.3.2 do Galaxy A12s (SM-A127F) e automação de build.
- **Objetivo:** Entregar suporte de software moderno, estável e ferramentas abertas para a comunidade Android.

| Especificação | Configuração |
| :--- | :--- |
| **SoC Alvo** | Samsung Exynos 850 (exynos3830 / ARM64) |
| **Dispositivo** | Samsung Galaxy A12s (SM-A127F) |
| **Base Firmware** | 7.3.2 (A12s) |
| **Árvores Kernel** | Samsung ACK 7.3 · Linux 6.12+ (ACK / Vanilla) |
| **Automação CI** | GitHub Actions (Automated Kernel & ROM Builds) |

---

## Projetos em Destaque

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/SaneHyuke/android_kernel_samsung_a12s-7.3-ACK">Yamuzi Kernel 7.3</a></h3>
      <p>Kernel Samsung ACK 7.3 para o Galaxy A12s (SM-A127F / Exynos 850), baseado na firmware base 7.3.2, com foco em estabilidade e compatibilidade.</p>
      <p><sub><code>C</code> · <code>Linux Kernel</code> · <code>ARM64</code></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/SaneHyuke/android_kernel_samsung_a12s-6.12">Ikarios Kernel 6.12</a></h3>
      <p>Port de Kernel Linux 6.12.x (Vanilla / ACK) com foco em bring-up moderno para o Samsung Galaxy A12s (SM-A127F / Exynos 850).</p>
      <p><sub><code>C</code> · <code>Linux Kernel</code> · <code>ARM64</code></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/SaneHyuke/Alias-Kitchen-V26.1">Alias Kitchen V26.1</a></h3>
      <p>Android ROM Kitchen multiplataforma com interface Flet compacta para extração, repacking e manipulação segura de partições (super, boot, AVB), debloat, CSC Samsung e build ZIP/TAR Odin.</p>
      <p><sub><code>Python</code> · <code>Flet</code> · <code>Android</code></sub></p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/SaneHyuke/luminus-loader">LUMINUS DSU Loader</a></h3>
      <p>Utilitário Android moderno para instalação simplificada, gerenciamento e boot de imagens GSI via Dynamic System Updates.</p>
      <p><sub><code>Kotlin</code> · <code>Android</code> · <code>DSU</code></sub></p>
    </td>
  </tr>
</table>

---

## Tecnologias & Ferramentas

<table width="100%">
  <tr>
    <td width="190"><strong>Sistemas & Kernel</strong></td>
    <td>
      <img src="https://img.shields.io/badge/C-161C27?style=flat-square&logo=c&logoColor=E6EDF3&labelColor=11161F" alt="C" />
      <img src="https://img.shields.io/badge/Linux-161C27?style=flat-square&logo=linux&logoColor=E6EDF3&labelColor=11161F" alt="Linux" />
      <img src="https://img.shields.io/badge/Shell_Script-161C27?style=flat-square&logo=gnu-bash&logoColor=E6EDF3&labelColor=11161F" alt="Shell Script" />
    </td>
  </tr>
  <tr>
    <td width="190"><strong>Android & Desktop</strong></td>
    <td>
      <img src="https://img.shields.io/badge/Python-161C27?style=flat-square&logo=python&logoColor=E6EDF3&labelColor=11161F" alt="Python" />
      <img src="https://img.shields.io/badge/Flet-161C27?style=flat-square&logo=flet&logoColor=E6EDF3&labelColor=11161F" alt="Flet" />
      <img src="https://img.shields.io/badge/Kotlin-161C27?style=flat-square&logo=kotlin&logoColor=E6EDF3&labelColor=11161F" alt="Kotlin" />
      <img src="https://img.shields.io/badge/Java-161C27?style=flat-square&logo=openjdk&logoColor=E6EDF3&labelColor=11161F" alt="Java" />
      <img src="https://img.shields.io/badge/Android-161C27?style=flat-square&logo=android&logoColor=E6EDF3&labelColor=11161F" alt="Android" />
    </td>
  </tr>
  <tr>
    <td width="190"><strong>CI/CD & Automação</strong></td>
    <td>
      <img src="https://img.shields.io/badge/GitHub_Actions-161C27?style=flat-square&logo=github-actions&logoColor=E6EDF3&labelColor=11161F" alt="GitHub Actions" />
      <img src="https://img.shields.io/badge/Git-161C27?style=flat-square&logo=git&logoColor=E6EDF3&labelColor=11161F" alt="Git" />
    </td>
  </tr>
</table>

---

## Notas de Arquitetura

<details>
  <summary><strong>Exynos 850 Bring-up &amp; Pipeline Android</strong></summary>
  <br />

- **Kernel Porting (ACK / Vanilla):** Adaptação de device trees, drivers de hardware e patches de compatibilidade para manter o Galaxy A12s (exynos3830) alinhado às árvores Linux 6.12+.
- **ROM Kitchens & Partições:** Engenharia de ferramentas desktop em Python + Flet para manipulação segura de imagens super, vendor_boot, erofs e ext4 multiplataforma.
- **Dynamic System Updates (DSU):** Desenvolvimento nativo em Kotlin para boot ágil de GSIs via Dynamic System Updates, sem alterações permanentes no dispositivo.

</details>

---

## Métricas no GitHub

<div align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fusers%2FSaneHyuke&query=public_repos&label=Reposit%C3%B3rios%20p%C3%BAblicos&color=2F81F7&labelColor=161C27&style=flat-square" alt="Repositórios públicos" />
  <img src="https://img.shields.io/github/stars/SaneHyuke?color=2F81F7&label=Stars&labelColor=161C27&style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/github/followers/SaneHyuke?color=2F81F7&label=Seguidores&labelColor=161C27&style=flat-square" alt="Seguidores" />
</div>

<div align="center">
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=SaneHyuke&theme=github_dark&hide_title=true" alt="GitHub Stats" />
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=SaneHyuke&theme=github_dark&hide_title=true" alt="Repositórios por Linguagem" />
</div>

<div align="center">
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=SaneHyuke&theme=github_dark&hide_title=true" alt="Linguagem Mais Usada" />
  <img width="48%" src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=SaneHyuke&theme=github_dark&hide_title=true" alt="Tempo Produtivo" />
</div>

<div align="center">
  <img width="97%" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=SaneHyuke&theme=github_dark&hide_title=true" alt="Perfil Detalhado" />
</div>

<div align="center">
  <img width="62%" src="https://streak-stats.demolab.com?user=SaneHyuke&theme=github-dark-blue&hide_border=false&border=212A38&background=11161F&ring=2F81F7&fire=2F81F7&currStreakLabel=E6EDF3&sideLabels=9BA7B4&dates=9BA7B4" alt="GitHub Streak" />
</div>

---

<div align="center">
  <sub>[Telegram](https://t.me/SaneHyuke) &nbsp;·&nbsp; [PegasusOS](https://t.me/ProjectPegasusOS) &nbsp;·&nbsp; [CreatorFlix](https://creatorflix.com.br)</sub>
</div>
