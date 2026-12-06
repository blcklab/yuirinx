# Themes

| Theme ID         | Export          | Appearance               |
| ---------------- | --------------- | ------------------------ |
| `yuirinx-noir`   | `yuirinxNoir`   | Muted dark               |
| `yuirinx-pearl`  | `yuirinxPearl`  | Warm light               |
| `yuirinx-aurora` | `yuirinxAurora` | Dark with bright accents |

## Pick a theme

Import a single theme from `@blcklab/yuirinx/theme/<theme-id>` and pass the object to `highlight()`.

```ts
import { yuirinxNoir } from "@blcklab/yuirinx/theme/yuirinx-noir";

const html = highlighter.highlight(code, {
  lang: "typescript",
  theme: yuirinxNoir,
});
```

## Switch between themes

Register the themes in `createHighlighter({ themes: [...] })`, then pass a theme ID to `highlight()`. Set `defaultTheme` if most snippets use the same theme. The `@blcklab/yuirinx/themes` entry exports all three built-in themes.

A specialized token like `string.escape` uses that style when the theme defines it, then falls back to `string` and finally the theme foreground. See [custom themes](custom-themes.md) to define your own colors or [rendering and styling](rendering.md#use-css-classes) to generate a stylesheet.
