<div align="center">

# ⚔️ Kenshi BR

### Guias, Calculadoras & Mapa Interativo — em Português

*Um hub completo para sobreviver (e prosperar) no deserto implacável de Kenshi.*

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-c08030?style=for-the-badge)
![Idioma](https://img.shields.io/badge/idioma-PT--BR-3a7a42?style=for-the-badge)
![Stack](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS%20vanilla-b85c2a?style=for-the-badge)
![Backend](https://img.shields.io/badge/backend-nenhum-2a5878?style=for-the-badge)

</div>

---

## 🏜️ O que é isso?

**Kenshi BR** é um site estático de guias para o jogo [Kenshi](https://store.steampowered.com/app/233860/Kenshi/), todo em português. Sem framework, sem build, sem backend — é abrir o `index.html` e jogar.

O projeto nasceu da falta de material em PT-BR para um jogo que não perdoa iniciantes. Aqui tem desde o plano de sobrevivência dos primeiros 50 dias até calculadoras de economia e um mapa interativo do mundo.

## 📖 Páginas

| Página | O que tem dentro |
|---|---|
| 🏠 [`index.html`](index.html) | Hub principal — Guia dos 50 Dias, treino, calculadoras, artefatos e simulador |
| 🗺️ [`mapa.html`](mapa.html) | Mapa interativo do mundo de Kenshi (Leaflet.js) com zonas, cidades e pontos de interesse |
| 🎒 [`itens-hub.html`](itens-hub.html) | Hub de itens e equipamentos |
| ⚔️ [`itens.html`](itens.html) | Catálogo completo de armas com stats e imagens |
| 🛡️ [`armaduras.html`](armaduras.html) | Catálogo completo de armaduras com stats e imagens |
| 📅 [`kenshi_50_days_guide.html`](kenshi_50_days_guide.html) | Guia standalone: como sobreviver aos primeiros 50 dias |
| 💪 [`kenshi_training_complete_guide.html`](kenshi_training_complete_guide.html) | Guia completo de treinamento de atributos |
| 🧮 [`kenshi_toolkit.html`](kenshi_toolkit.html) | Toolkit de calculadoras (economia, produção e mais) |

## 🚀 Como rodar

Não precisa de nada. Clone e abra:

```bash
git clone https://github.com/bunihayashi/kenshi-br.git
cd kenshi-br
# abra o index.html no navegador, ou sirva localmente:
npx serve .
```

## 🛠️ Stack & Arquitetura

- **HTML + CSS + JavaScript vanilla** — todo CSS/JS é inline em cada página, zero dependência de build
- **[Leaflet.js](https://leafletjs.com/)** — somente na página do mapa
- **Google Fonts** — Bebas Neue, IBM Plex Mono, IBM Plex Sans
- **Tema visual** — paleta deserto/steampunk escuro inspirada na estética do jogo (`--sand`, `--rust`, `--ash`, `--bone`)
- **Dados** — catálogos de armas, armaduras e referências do mundo em arquivos `*-data.js`, mais de 600 KB de dados estruturados + tradução PT-BR completa em [`kenshi_translations_pt_br.json`](kenshi_translations_pt_br.json)
- **Ferramentas** — scripts Node.js em [`tools/`](tools/) para sincronizar e atualizar os catálogos de dados

## 🚧 Status

O projeto está **em desenvolvimento** — funcional, mas ainda recebendo conteúdo e polimento. Sugestões e contribuições são bem-vindas via issues.

## 📜 Aviso

Projeto de fãs, sem afiliação com a Lo-Fi Games. Kenshi e todos os seus assets pertencem à [Lo-Fi Games](https://lofigames.com/). Dados de referência baseados na [Kenshi Wiki](https://kenshi.fandom.com/).

---

<div align="center">

*"Não é um RPG sobre ser o herói. É um RPG sobre sobreviver."*

</div>
