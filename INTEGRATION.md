# Yuirinx 0.1.4 · Principia Playground

This is an additive integration bundle, not a replacement Yuirinx repository. No library source, npm dependencies or existing docs are modified. It targets the public npm version 0.1.4, using the export layout and API documented in the GitHub master branch (which still reported 0.1.3 at review time). Direct registry and CDN retrieval was unavailable during preparation. Validate the exact published release before committing.

## Installation

Copy `.principia/` and `scripts/verify-principia-yuirinx.mjs` into the root of your Yuirinx Git repository. The hidden `.principia` directory must be committed. If you already have a `principia.config.json`, preserve it and merge only `playground.manifest` (and ensure `playground.enabled` is not false). Otherwise use the provided config. It uses automatic Markdown navigation in the existing `docs/` folder and the `master` branch. Change `ref` if your actual branch differs. Do not overwrite existing examples without reviewing changes.

## Published-package preflight (WSL)

Run from the Yuirinx repository after copying the files:

```bash
CHECK_DIR=$(mktemp -d)
npm install --prefix "$CHECK_DIR" --no-save --ignore-scripts @blcklab/yuirinx@0.1.4
node scripts/verify-principia-yuirinx.mjs "$CHECK_DIR/node_modules/@blcklab/yuirinx"
rm -rf "$CHECK_DIR"
```

The preflight checks the actual npm version, imports, registered grammar IDs, token reconstruction, three themes and both HTML rendering modes. It does not execute the DOM runners or verify the CDN. If this fails, do not commit yet; inspect the export mismatch.

## Publish to GitHub

```bash
git status --short
git add .principia principia.config.json scripts/verify-principia-yuirinx.mjs
git commit -m "docs: add Yuirinx 0.1.4 interactive Principia Playground"
git push origin master
```

Open https://principia.blcklab.vercel.app/blcklab/yuirinx and choose Playground, then Yuirinx Studio → Syntax Studio. Existing CDN caches may briefly serve older repository content. Check the selected Git ref. This integration does not require a new Yuirinx npm release or a Principia deployment.

## Portfolio capture

Open Syntax Studio with the default TypeScript orbit sample and Aurora theme. Expand the preview using Principia's preview controls, if available. Use a wide desktop viewport (1440 × 900 or 1920 × 1080), then capture the workspace after actual token counts appear. The alternate capture is Theme Gallery. All text, token counts and elapsed times are generated from the actual library, never hard-coded.

## Acceptance

- Every example loads automatically, with no console errors.
- Edit source, select language, switch theme, toggle rendering and output tabs.
- Theme Gallery displays three distinct built-in themes.
- Custom Grammar displays orbit-script highlighting.
- Theme Designer changes token colors in real time.
- Escaping Lab reports literal text and no executable elements.
- Performance Lab produces measured median/max results.
- Check mobile layout, reset, rerun and navigation cleanup.

The package includes 5 plugin collections and 13 DOM examples, with 32 individually imported language grammars plus built-in plaintext. Grammar groups use at most 8 runtime imports including the themes aggregate. There is no network access after bootstrap, source evaluation, new host dependency or relaxed sandbox.

## Prepared verification

Manifest and config validated using Principia 0.24.3 JSON schemas; all runner files and the preflight script passed Node syntax checks. Real 0.1.4 package execution and live browser acceptance remain pending.
