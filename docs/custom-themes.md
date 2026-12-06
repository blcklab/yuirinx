# Custom themes

A theme sets the code block's foreground and background, then adds styles for individual token types.

```ts
import { createHighlighter, type Theme } from "@blcklab/yuirinx";
import { typescript } from "@blcklab/yuirinx/lang/typescript";

const midnight: Theme = {
  id: "midnight",
  name: "Midnight",
  type: "dark",
  foreground: "#e6e9f2",
  background: "#090b12",
  tokens: {
    comment: { color: "#8f9bb3", fontStyle: "italic" },
    keyword: { color: "#ff7da8", fontWeight: "semibold" },
    "keyword.control": { color: "#ff9b73" },
    string: { color: "#8bd6aa" },
    number: { color: "#f0bd73" },
  },
};

const highlighter = createHighlighter({ languages: [typescript] });
const html = highlighter.highlight("const count = 42;", {
  lang: "typescript",
  theme: midnight,
});
```

Pass the theme object directly, as above, or register it to refer to it by ID. The `keyword.control` entry styles control keywords while other keyword subtypes can use `keyword`.

## Style properties

| Property                   | Values                                          |
| -------------------------- | ----------------------------------------------- |
| `color`, `backgroundColor` | Valid hex, RGB, or HSL colors, or `transparent` |
| `fontStyle`                | `normal`, `italic`                              |
| `fontWeight`               | `normal`, `medium`, `semibold`, `bold`          |
| `textDecoration`           | `none`, `underline`, `line-through`             |

Yuirinx skips invalid colors. To use the theme with CSS classes, generate a stylesheet with `themeToCss(midnight)`. See [rendering and styling](rendering.md#use-css-classes).

## Choose fallback colors

Set `fallbackPalette` to an array of readable colors for [`color-lines` mode](rendering.md#handle-an-unknown-language). If you omit the palette, Yuirinx uses valid token colors. With no usable colors, it renders plain text.
