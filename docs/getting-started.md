# Getting started

Install Yuirinx in your project. The package supports Node.js 18 and later and ships ESM and CommonJS builds. See the [browser guide](browser-and-frameworks.md) for use in a browser.

```bash
npm install @blcklab/yuirinx
```

## Highlight your first snippet

Pick a language and a theme. This example sets both as defaults, so the same highlighter can render several snippets without repeating the options.

```ts
import { createHighlighter } from "@blcklab/yuirinx";
import { json } from "@blcklab/yuirinx/lang/json";
import { yuirinxPearl } from "@blcklab/yuirinx/theme/yuirinx-pearl";

const highlighter = createHighlighter({
  languages: [json],
  themes: [yuirinxPearl],
  defaultLanguage: "json",
  defaultTheme: "yuirinx-pearl",
});

const html = highlighter.highlight('{ "ready": true }');
```

The result is an escaped `<pre><code>` block with inline theme styles. Add [container CSS](rendering.md#style-the-code-block) for padding, fonts, and scrolling.

## Add a language or theme later

Call `highlighter.registerLanguage(grammar)` or `highlighter.registerTheme(theme)`. Each highlighter has its own registry. Duplicate IDs or conflicting language aliases throw a `YuirinxError`.

Pass `lang` or `theme` to `highlight()` to override the defaults for one snippet. The [language list](languages.md) and [theme guide](themes.md) show what you can import.
