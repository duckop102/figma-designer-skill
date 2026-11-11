# Driving a Figma board through opencli

## Connect

```sh
opencli doctor                                   # extensionConnected must be true
opencli browser open "<figma board url>" --session figma
opencli browser eval "typeof figma" --session figma   # "object": the page exposes the plugin-style API
```

Wait about 6 seconds after `open` before the first eval. The board must be one the user can edit.

## What worked (FigJam board, tested)

- `figma.currentPage.children` lists top-level nodes with `id, type, name, x, y, width, height`.
- Move: set `node.x`, `node.y`. Text: `const t = proto.clone(); await figma.loadFontAsync(proto.fontName); t.characters = "7"; t.fontSize = 120`. Cloning an existing label keeps the file's font and colour.
- Rectangles: `figma.createRectangle()`, `.resize(w, h)`, `.fills`, `.strokes`, `.cornerRadius`, then `page.appendChild`, and `page.insertChild(0, rect)` to send behind everything.
- `eval` accepts an async IIFE and returns its JSON string; keep output small.
- Screenshot: `opencli browser screenshot --session figma` returns base64 PNG in `data`; decode to a file and Read it.

## Gotchas

- Node names can carry suffixes (`LevelData_1 10`): match with `/^LevelData_(\d+)(\s.*)?$/`.
- The board uses large coordinates (around -9000); read positions first and place new content next to the user's, never at 0,0.
- On Windows, build JS in a file and pass it with `"$(cat file.js)"`; avoid python heredocs containing regex backslashes.
- Group size (10), item height (480) and gap are board-specific: read them from the nodes, do not assume.

## Design file features (tested in a scratch design file)

`figma.createFrame()` with auto layout (`layoutMode`, `itemSpacing`, padding, `primaryAxisSizingMode = 'AUTO'`, `cornerRadius`), `figma.createText()` after `loadFontAsync`, `figma.createComponent()` and image fills all work from `opencli browser eval` on a `/design/` file. Variables and library components are untested here; use the Figma MCP (`/figma-use`) for those.

## Importing images

- Small image (about 3 KB base64 or less): decode in the eval, `figma.createImage(bytes)`, then `rect.fills = [{type:'IMAGE', imageHash: img.hash, scaleMode:'FILL'}]`. Works. The Windows `.cmd` wrapper rejects an eval argument above roughly 8 KB, so this suits only tiny images.
- Real images (tested with a 344 KB PNG): use the Figma MCP `upload_assets` (`fileKey`, `count`, optional `nodeIds` to fill existing nodes), then `curl -F "file=@x.png;type=image/png;filename=LevelData_7.png" "<submitUrl>"`. The filename becomes the layer name; without `nodeIds` it creates one frame per image on the current page. At most 60 URLs per call, 10 MB per image, URLs expire after 10 minutes.
- These do not work: `fetch` from the Figma page to a local http server (the eval hangs until the 115 s timeout); `opencli browser upload` into an injected file input (CDP answers "Not allowed"); sending base64 in chunks (every chunk hits the same argument limit).
- After uploading, run the arrange scripts on the new frames; they match nodes by name.

## Untested

- Re-running the bundled scripts from this skill folder: they were generalised from the two scripts that ran on the board (CFG block added) and passed a JavaScript syntax check only.
