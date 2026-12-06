# Browser and frameworks

With a bundler, use the same package imports as in [Getting started](getting-started.md). Yuirinx runs synchronously, so you can share a configured instance across renders on the server, in the browser, or in a worker. Create separate instances when registries differ.

## Use browser modules

For a plain HTML page, serve the ESM build over HTTP. This example assumes the installed package is available under `./node_modules/`. You can also use an import map or an ESM CDN.

```html
<div id="output"></div>
<script type="module">
  import { createHighlighter } from "./node_modules/@blcklab/yuirinx/dist/esm/index.js";
  import { javascript } from "./node_modules/@blcklab/yuirinx/dist/esm/languages/javascript.js";
  import { yuirinxNoir } from "./node_modules/@blcklab/yuirinx/dist/esm/themes/yuirinx-noir.js";

  const highlighter = createHighlighter({ languages: [javascript] });
  document.querySelector("#output").innerHTML = highlighter.highlight(
    "const ready = true;",
    { lang: "javascript", theme: yuirinxNoir },
  );
</script>
```

## Share a helper in your app

```js
// highlight-code.js
import { createHighlighter } from "@blcklab/yuirinx";
import { typescript } from "@blcklab/yuirinx/lang/typescript";
import { yuirinxNoir } from "@blcklab/yuirinx/theme/yuirinx-noir";

const highlighter = createHighlighter({ languages: [typescript] });

export function highlightCode(code) {
  return highlighter.highlight(code, {
    lang: "typescript",
    theme: yuirinxNoir,
  });
}
```

## Vue

```vue
<script setup>
import { computed } from "vue";
import { highlightCode } from "./highlight-code.js";

const props = defineProps({ code: String });
const html = computed(() => highlightCode(props.code ?? ""));
</script>

<template>
  <div v-html="html"></div>
</template>
```

## React

```jsx
import { highlightCode } from "./highlight-code.js";

export function CodeBlock({ code }) {
  return <div dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />;
}
```

Pass Yuirinx's escaped output directly to the HTML binding. If you prefer to render regular Vue or React text nodes, use [`tokenize()`](api.md#work-with-tokens) and display each token's value as text.
