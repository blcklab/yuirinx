# Rendering and styling

`highlight()` returns an escaped `<pre><code>` block. Inline styles are the default, so the chosen theme works without a theme stylesheet.

## Use CSS classes

Use `mode: "classes"` to style tokens through a stylesheet. This works with Content Security Policies that restrict inline styles.

```ts
import { themeToCss } from "@blcklab/yuirinx";
import { yuirinxNoir } from "@blcklab/yuirinx/theme/yuirinx-noir";

const html = highlighter.highlight(code, {
  lang: "typescript",
  theme: yuirinxNoir,
  mode: "classes",
});

const css = themeToCss(yuirinxNoir);
```

Serve `css` as a stylesheet alongside the rendered code. A `function.call` token gets both `tok-function` and `tok-function-call`, so you can style the group and override a specific token type.

If you set `classPrefix`, use the same value in both calls. For a custom selector such as `.article-code`, set `preClass: "article-code"` on the code block.

## Style the code block

The theme sets the text and background colors. Add your own spacing and typography.

```css
.yuirinx {
  margin: 0;
  overflow-x: auto;
  padding: 1rem;
  border-radius: 0.5rem;
  font:
    0.875rem/1.6 ui-monospace,
    monospace;
}

.yuirinx code {
  font: inherit;
}
```

Use `preClass` and `codeClass` to add classes to the wrappers. Set `wrap: false` if your component already renders its own `<pre>` and `<code>` elements.

## Handle an unknown language

Yuirinx shows escaped plain text when the requested language is unavailable. Add `fallback: "color-lines"` to color whole lines using the active theme's palette.

```ts
const html = highlighter.highlight(code, {
  lang: "my-dsl",
  theme: yuirinxNoir,
  fallback: "color-lines",
});
```

The same input and theme produce the same colors in Node.js and the browser. `themeToCss()` includes the matching line classes. With no usable palette, the output stays plain. Explicit plaintext IDs such as `text` stay plain as well. Use `defaultFallback` to set this behavior for an entire highlighter.

## Render tokens yourself

Call `highlighter.tokenize(code, "typescript")` to get tokens with their type, text, and source offsets. Use framework text nodes or [escape the token values](security.md#render-source-as-text) when building your own HTML.
