<p align="center">
 <img
  src="https://cdn.jsdelivr.net/gh/blcklab/yuirinx@master/docs/logo.png"
  alt="Yuirinx logo"
  width="110"
/>
</p>

# Yuirinx

<p align="left">
  <img src="https://img.shields.io/npm/v/@blcklab/yuirinx?style=flat-square" alt="npm version" />
  <img src="https://img.shields.io/npm/dm/@blcklab/yuirinx?style=flat-square" alt="downloads" />
  <img src="https://github.com/blcklab/yuirinx/actions/workflows/test.yml/badge.svg?style=flat-square" alt="tests" />
  <img src="https://img.shields.io/github/license/blcklab/yuirinx?style=flat-square" alt="license" />
</p>

Yuirinx highlights code for docs, blogs, and previews. It runs synchronously in Node.js and the browser and has zero runtime dependencies. Import the languages and themes you use.

## Install

```bash
npm install @blcklab/yuirinx
```

## Highlight code

```ts
import { createHighlighter } from "@blcklab/yuirinx";
import { typescript } from "@blcklab/yuirinx/lang/typescript";
import { yuirinxNoir } from "@blcklab/yuirinx/theme/yuirinx-noir";

const highlighter = createHighlighter({
  languages: [typescript],
  themes: [yuirinxNoir],
});

const html = highlighter.highlight('const greeting: string = "Hello!";', {
  lang: "typescript",
  theme: "yuirinx-noir",
});
```

`html` is an escaped `<pre><code>` block with inline styles. If a language is unavailable, Yuirinx shows the source as plain text.

## Docs

- [Getting started](https://github.com/blcklab/yuirinx/blob/master/docs/getting-started.md)
- [All guides](https://github.com/blcklab/yuirinx/blob/master/docs/index.md)
- [API reference](https://github.com/blcklab/yuirinx/blob/master/docs/api.md)

## License

[MIT](https://github.com/blcklab/yuirinx/blob/master/LICENSE)
