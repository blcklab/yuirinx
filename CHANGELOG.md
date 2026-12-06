# Changelog

## 0.1.2

- Fixed token colors in class mode by emitting both specific and parent token classes.
- Fixed adjacent operators, JavaScript regex literals, JSX and TSX, Markdown block detection, and CSS percentage units.
- Made `highlight(code)` work with the configured defaults and included `plaintext` in `listLanguages()`.
- Added conditional grammar rules with `when(match, context)` and validation for `maxStateDepth`.
- Reduced duplication between related ESM imports and kept CommonJS entry points self-contained.
- Added release checks for formatting, bundled output, and the packed npm package.

## 0.1.0

- First release of Yuirinx, a synchronous syntax highlighter with zero runtime dependencies.
- Added HTML output with inline styles or CSS classes, plus a token API for custom rendering.
- Included 34 language modules, three built-in themes, and support for custom grammars and themes.
- Added plain-text fallback with optional theme-based line colors.
- Shipped ESM, CommonJS, and TypeScript declarations, with examples for browsers and Node.js.
