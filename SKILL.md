---
name: figma-designer
description: Work in Figma/FigJam end to end and hand back a finished, good-looking result — arrange boards (clusters, numbering, backgrounds, alignment), build new UI designs, bring images or data in — through opencli on the user's open board, with the Figma MCP as backup and the anti-slop design skills for taste. Use for any request that names Figma, FigJam, a figma.com link, or a design board.
---

# Figma designer

Deliver a board or design the user accepts on first look. Plan the end state, build it, look at a screenshot, fix what a designer would fix, then report.

Reply to the user in Vietnamese.

## Pick the route

1. **opencli** first, for any board that is open in the user's Chrome (organize, rename, align, add labels/backgrounds). Details and tested snippets: [opencli-figma](references/opencli-figma.md).
2. **Figma MCP** (`mcp__claude_ai_Figma__*`; load `/figma-use` first) when opencli cannot reach the file, when building a design with library components/variables, or when images must be uploaded. Needs the `fileKey` from the URL (`figma.com/board/<fileKey>/...`).
3. Ask the user a question only when the end state is ambiguous in a way that changes the result (which items, which grouping, which style). Everything else: choose a sensible default and state it.

## Steps

1. **End state.** Write one sentence naming the structure (what groups, what order, what labels, what spacing). For a design task add the brief: audience, tone, screens. Done when a screenshot could be compared against that sentence.
2. **Inventory.** List the target nodes (id, type, name, x, y, size). Find the node that carries the file's existing text style and reuse it for new labels. Done when every item to move has been found by name and the count matches what the user said.
3. **Taste.** For anything designed rather than only arranged, invoke `design-taste-frontend` (direction, type, palette, look-and-fix loop), `ui-ux-pro-max` (palettes, font pairs, UX rules) and `frontend-design` (avoid templated defaults) before drawing. Done when the design has one stated direction: type pair, 3–5 colour tokens, spacing unit.
4. **Build.** Apply the change with the smallest set of operations. Keep the user's own nodes: move or rename them, leave their content and style as they are. Name every node you create (`label 1-10`, `num 7`, `cluster bg 1-10`) so it is findable and removable.
5. **Look.** Zoom to the work (`figma.viewport.scrollAndZoomIntoView(nodes)`), take a screenshot, read it. Check alignment, equal gaps, overlaps, clipped text, readable numbers, background behind and not over. Fix and re-shoot until nothing needs fixing.
6. **Report.** What was placed (counts), node names added, what was left untouched, and anything not verified.

## Arrange recipes (tested on a FigJam board)

- Rows of N with a cluster label on the left and a number under every item: `scripts/cluster_layout.js`.
- White rounded background behind each cluster, sent to the back: `scripts/cluster_bg.js`.
- Both scripts take a `CFG` block at the top; edit it, then `opencli browser eval "$(cat script.js)" --session figma`. Run each script once: a second run of `cluster_layout.js` adds the labels again (delete nodes named `num N` / `label A-B` first).

## Guardrails

- opencli acts in the user's real account: the board edit the user asked for is authorized; any extra write (comments, sharing, deleting) is confirmed first.
- Every change stays undoable with Ctrl+Z; the user's own nodes are never deleted.
- Image import goes through the Figma MCP `upload_assets` plus `curl`, because opencli cannot carry large files ([opencli-figma](references/opencli-figma.md)).
- Anything not listed as tested in that reference is labelled untested in the report.
