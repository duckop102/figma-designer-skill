# figma-designer

![version](https://img.shields.io/badge/version-1.0.0-2563eb?style=flat-square) ![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-7c3aed?style=flat-square) ![OpenCLI](https://img.shields.io/badge/OpenCLI-%E2%89%A5_2.0-2563eb?style=flat-square) ![Figma MCP](https://img.shields.io/badge/Figma-MCP-f24e1e?style=flat-square&logo=figma&logoColor=white) ![private](https://img.shields.io/badge/use-personal-64748b?style=flat-square)

A Claude Code skill that works in Figma and FigJam and hands back a finished result: arranged boards (clusters, numbering, backgrounds, alignment), new UI designs, imported images or data. It plans the end state, builds it, checks a screenshot, and fixes what a designer would fix.

## What it does

- **Route.** Uses OpenCLI on a board already open in your browser. Falls back to the Figma MCP when it needs library components, variables, image upload, or a file OpenCLI can't reach.
- **Taste.** For design work it calls the anti-slop design skills (`design-taste-frontend`, `ui-ux-pro-max`, `frontend-design`).
- **Check.** Zooms to the work, screenshots it, and fixes alignment, gaps, overlaps and clipped text before it reports.
- **Guardrails.** Your own nodes are never deleted, every change can be undone with Ctrl+Z, and writes beyond the request (comments, sharing) are confirmed first.

## Requirements

| Component | Version | Why |
|---|---|---|
| Claude Code | current | loads the skill |
| [OpenCLI](https://github.com/jackwener/OpenCLI) + Browser Bridge extension | ≥ 2.0 | edits the board open in your browser (Chrome or ego lite) |
| Node.js | 20.18+ | OpenCLI |
| A Figma account signed in **in that browser** | — | OpenCLI acts as you |
| Figma MCP *(optional)* | claude.ai connector | components, variables, `upload_assets`, files not open in the browser |
| `design-taste-frontend`, `ui-ux-pro-max`, `frontend-design` *(optional)* | any | taste for designed (not just arranged) work |
| `curl` | any | image import together with `upload_assets` |

## Install

```bash
gh auth login && gh auth setup-git          # private repo
git clone https://github.com/duckop102/figma-designer-skill.git ~/.claude/skills/figma-designer
npm i -g @jackwener/opencli && opencli doctor   # needs: Extension connected
```

Open your board in the browser that has the Browser Bridge extension, then restart Claude Code.

## Usage

- *"sắp xếp board FigJam này thành cụm 10, đánh số, nền trắng"*
- *"thiết kế màn hình shop cho game, phong cách cozy"*
- *"đưa 20 ảnh này vào Figma"*

The agent replies in Vietnamese and reports counts, node names added, and anything it didn't verify.

## Structure

```text
figma-designer/
├── SKILL.md                    # route, steps, recipes, guardrails
├── references/opencli-figma.md # tested OpenCLI snippets and limits
└── scripts/
    ├── cluster_layout.js       # rows of N with labels and numbers (edit CFG, run once)
    └── cluster_bg.js           # white rounded background behind each cluster
```

Run a recipe with `opencli browser eval "$(cat scripts/cluster_layout.js)" --session figma` after you edit its `CFG` block.

## Update

```bash
git -C ~/.claude/skills/figma-designer pull
```

Versions follow [SemVer](https://semver.org). See [CHANGELOG.md](CHANGELOG.md).

## License

Personal toolkit, not licensed for reuse (all rights reserved).
