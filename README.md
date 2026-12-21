<div align="center">

<img src="assets/banner.gif" alt="Figma Designer: a pixel-art sunset over the sea with turning sun rays, drifting clouds, a sailboat and birds, while a Figma selection box and cursor hop from a cloud to the sun to the boat, under the title and the line: boards arranged, screens designed, checked by eye" width="100%"/>

<br/>

![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-8b5cf6?style=flat-square)
![Version](https://img.shields.io/badge/release-v1.0.0-161616?style=flat-square)
![Figma](https://img.shields.io/badge/Figma-%7C%20FigJam-161616?style=flat-square)
![OpenCLI](https://img.shields.io/badge/OpenCLI-%E2%89%A5%202.0-161616?style=flat-square)
![MCP](https://img.shields.io/badge/Figma%20MCP-fallback-161616?style=flat-square)

**Hand back a board or a design the user accepts on first look.**

[Quick start](#-quick-start) · [Routes](#-two-routes) · [Workflow](#-how-it-works) · [Recipes](#-tested-recipes) · [Layout](#-repository-layout)

</div>

<br/>

## ✨ What it does

| | |
|---|---|
| 🗂 **Arranges boards** | Clusters, rows of N, numbering, labels in the file's own text style, rounded backgrounds sent to the back. |
| 🎨 **Designs screens** | Auto-layout frames, components and text, guided by the anti-slop design skills for direction, type and palette. |
| 🖼 **Brings images in** | Uploads real PNGs through the Figma MCP, named as layers, up to 60 per call. |
| 👀 **Checks its work** | Zooms to the result, screenshots it, and fixes gaps, overlaps and clipped text before reporting. |
| ↩️ **Stays undoable** | Never deletes your nodes. Every change can be reverted with Ctrl+Z. |

<br/>

## 🛣 Two routes

| Route | When | Strength |
|---|---|---|
| ⚡ **OpenCLI** *(first)* | The board is open in your browser | Full Plugin API through `eval`, instant, acts as you |
| 🔌 **Figma MCP** *(fallback)* | Library components, variables, image upload, or a file not open in the browser | Official API, works on any file you can access |

<br/>

## 🧭 How it works

```mermaid
flowchart TD
    A[Request] --> B[End state in one sentence]
    B --> C[Inventory nodes:<br/>id, name, position, size]
    C --> D{Designed or arranged?}
    D -->|Designed| E[Taste pass:<br/>direction, type, palette]
    D -->|Arranged| F[Build with the<br/>smallest set of operations]
    E --> F
    F --> G[Zoom and screenshot]
    G --> H{Looks right?}
    H -->|No| F
    H -->|Yes| I[Report: counts, names,<br/>what was not verified]
```

<br/>

## 🚀 Quick start

### 1. Install

```bash
gh auth login && gh auth setup-git          # private repo
git clone https://github.com/duckop102/figma-designer-skill.git ~/.claude/skills/figma-designer
```

### 2. Tools

| Requirement | Version | Why |
|---|---|---|
| [OpenCLI](https://github.com/jackwener/OpenCLI) + Browser Bridge extension | ≥ 2.0 | edits the board open in your browser |
| Node.js | 20.18+ | runs OpenCLI |
| Figma account, signed in in that browser | — | OpenCLI acts as you |
| Figma MCP *(optional)* | claude.ai connector | components, variables, `upload_assets` |
| `design-taste-frontend`, `ui-ux-pro-max`, `frontend-design` *(optional)* | any | taste for designed work |

```bash
npm i -g @jackwener/opencli && opencli doctor   # expect: Extension connected
```

### 3. Ask Claude

```text
sắp xếp board FigJam này thành cụm 10, đánh số, nền trắng
thiết kế màn hình shop cho game, phong cách cozy
đưa 20 ảnh này vào Figma
```

<br/>

## 🧪 Tested recipes

| Script | Does | Run |
|---|---|---|
| `scripts/cluster_layout.js` | Rows of N per cluster, label on the left, number under each item | edit `CFG`, run once |
| `scripts/cluster_bg.js` | White rounded background behind each cluster, sent to the back | edit `CFG`, run once |

```bash
opencli browser eval "$(cat scripts/cluster_layout.js)" --session figma
```

More snippets, limits and what failed: [`references/opencli-figma.md`](references/opencli-figma.md).

<br/>

## 📁 Repository layout

```text
figma-designer/
├── SKILL.md                      # the skill Claude loads: routes, steps, guardrails
├── references/
│   └── opencli-figma.md          # tested OpenCLI snippets, limits, failures
├── scripts/
│   ├── cluster_layout.js         # rows, labels, numbers
│   └── cluster_bg.js             # cluster backgrounds
└── assets/
    └── banner.gif
```

<br/>

## ⚠️ Known limits

- OpenCLI cannot carry large files; image import goes through the Figma MCP `upload_assets`.
- Variables and library components are untested through OpenCLI; the MCP route handles them.
- Running `cluster_layout.js` twice adds the labels twice. Delete nodes named `label *` and `num *` first.

<br/>

## 📝 Changelog and license

Versions follow [SemVer](https://semver.org); see [CHANGELOG.md](CHANGELOG.md). Personal toolkit, not licensed for reuse.

<div align="center">
<br/>
<sub>Built for <a href="https://claude.com/claude-code">Claude Code</a> · Banner: original generated pixel art; text in <a href="https://fonts.google.com/specimen/Workbench">Workbench</a> and <a href="https://fonts.google.com/specimen/Jersey+10">Jersey 10</a> (OFL)</sub>
</div>
