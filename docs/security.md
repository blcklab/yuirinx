# Security

## Render source as text

`highlight()` and `render()` escape `&`, `<`, `>`, double quotes, and single quotes in source text. Insert their output as HTML element content. Keep it out of attributes, scripts, styles, and URLs.

When building your own renderer with `tokenize()`, render `token.value` as a framework text node or call `escapeHtml(token.value)` before adding it to an HTML string.

## Control the configuration

Keep grammars, themes, and the `themeToCss()` selector under your application's control. Custom grammars can run JavaScript callbacks during tokenization. Yuirinx sanitizes generated class names and accepts a limited set of theme style properties and color formats.

If your Content Security Policy restricts inline styles, [render with CSS classes](rendering.md#use-css-classes) and serve the generated theme stylesheet.

## Report a vulnerability

Contact the maintainer privately with the affected version, steps to reproduce, and the impact.
