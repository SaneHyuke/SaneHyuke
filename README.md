<div align="center">
  <img src="assets/logo-sanehyuke-banner.png" width="600" alt="Banner SaneHyuke" />

  <h3>Dev · Maintainer · Porter OneUI</h3>

  <a href="https://t.me/SaneHyuke"><img src="https://img.shields.io/badge/Telegram-2AABEE?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://t.me/PegasusOS"><img src="https://img.shields.io/badge/PegasusOS-1F6FEB?style=for-the-badge&logo=telegram&logoColor=white" alt="PegasusOS" /></a>
  <a href="https://creatorflix.com.br"><img src="https://img.shields.io/badge/CreatorFlix-FF6B00?style=for-the-badge&logo=youtube&logoColor=white" alt="CreatorFlix" /></a>
  <img src="https://komarev.com/ghpvc/?username=SaneHyuke&label=Visitas&color=1F6FEB&style=for-the-badge" alt="Profile Views" />
</div>

---

## 👨‍💻 Sobre Mim

Dev, Maintainer e Porter OneUI focado em **sistemas de baixo nível** no ecossistema Android, engenharia de software e automação. Atuo principalmente no **bring-up e port de Kernels Linux modernos (ACK / Vanilla)** para dispositivos Samsung com chipset **Exynos 850 (exynos3830)**, além do desenvolvimento de **ROM Kitchens multiplataforma** e utilitários nativos para a comunidade.

- 🎯 **Foco atual:** Bring-up de Kernels Linux 6.12+ (Exynos 850), port de ROMs customizadas sobre a base **7.3.2** do Galaxy A12s (`SM-A127F`) e automação de build.
- 🚀 **Objetivo:** Entregar suporte de software moderno, estável e ferramentas abertas para a comunidade Android.

```yaml
# SaneHyuke@kernel-lab — Ambiente & Alvos Principais
target_soc:     "Samsung Exynos 850 (exynos3830 / ARM64)"
target_device:  "Samsung Galaxy A12s (SM-A127F)"
firmware_base:  "7.3.2 (A12s)"
kernel_trees:   ["Samsung ACK 7.3", "Linux 6.12+ (ACK / Vanilla)"]
core_projects:  ["Yamuzi Kernel 7.3", "Ikarios Kernel", "Alias Kitchen V26.1", "LUMINUS DSU Loader"]
primary_stack:  ["C", "Python / Flet", "Kotlin", "Java", "Shell"]
ci_automation:  "GitHub Actions (Automated Kernel & ROM Builds)"
```

---

## 🚀 Projetos em Destaque

| Projeto | Descrição | Tecnologias |
|---|---|---|
| [**Yamuzi Kernel 7.3**](https://github.com/SaneHyuke/android_kernel_samsung_a12s-7.3-ACK) | Kernel Samsung ACK 7.3 para o Galaxy A12s (`SM-A127F` / Exynos 850), baseado na firmware base **7.3.2**, com foco em estabilidade e compatibilidade. | `C` · `Linux Kernel` · `ARM64` |
| [**Ikarios Kernel 6.12**](https://github.com/SaneHyuke/android_kernel_samsung_a12s-6.12) | Port de Kernel Linux 6.12.x (Vanilla / ACK) com foco em bring-up moderno para o Samsung Galaxy A12s (`SM-A127F` / Exynos 850). | `C` · `Linux Kernel` · `ARM64` |
| [**Alias Kitchen V26.1**](https://github.com/SaneHyuke/Alias-Kitchen-V26.1) | Android ROM Kitchen multiplataforma (V26.1) com interface Flet compacta e fluida para extração, repacking e manipulação segura de partições (`super`, boot, AVB), debloat, CSC Samsung e build de ZIP flashável/TAR Odin. | `Python` · `Flet` |
| [**LUMINUS DSU Loader**](https://github.com/SaneHyuke/luminus-loader) | Utilitário Android moderno para instalação simplificada, gerenciamento e boot de imagens GSI via Dynamic System Updates. | `Kotlin` · `Android` · `DSU` |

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
      <img src="https://img.shields.io/badge/Flet-FFD54F?style=for-the-badge&logo=flet&logoColor=black" alt="Flet" />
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

- **Kernel Porting (ACK / Vanilla):** Adaptação de device trees, drivers de hardware e patches de compatibilidade para manter o Galaxy A12s (`exynos3830`) alinhado às árvores Linux 6.12+.
- **ROM Kitchens &amp; Partições:** Engenharia de ferramentas desktop em `Python + Flet` para manipulação segura de imagens `super`, `vendor_boot`, `erofs` e `ext4` multiplataforma.
- **DSU:** Desenvolvimento nativo em `Kotlin` para boot ágil de GSIs via Dynamic System Updates, sem alterações permanentes no dispositivo.

</details>

---

## 📊 Métricas no GitHub

<!-- Métricas GitHub -->
<div align="center">
  <img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Fusers%2FSaneHyuke&query=public_repos&label=Reposit%C3%B3rios%20p%C3%BAblicos&color=1F6FEB&style=for-the-badge" alt="Repositórios públicos" />
</div>

<div align="center">
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=SaneHyuke&theme=github_dark" alt="GitHub Stats" />
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=SaneHyuke&theme=github_dark" alt="Perfil Detalhado" />
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=SaneHyuke&theme=github_dark" alt="Repos por Linguagem" />
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=SaneHyuke&theme=github_dark" alt="Linguagem Mais Usada" />
  <img width="340" src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=SaneHyuke&theme=github_dark" alt="Tempo Produtivo" />
</div>

<div align="center">
  <img width="490" src="https://streak-stats.demolab.com?user=SaneHyuke&theme=github-dark-blue&hide_border=true&background=0D1117" alt="GitHub Streak" />
</div>
