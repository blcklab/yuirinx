# API reference

Import the public API from `@blcklab/yuirinx`. The `@blcklab/yuirinx/core` entry provides the instance API, types, and helpers.

## Create a highlighter

`createHighlighter(options?)` creates a highlighter with its own language and theme registries.

| Option            | Default       | What it does                                                       |
| ----------------- | ------------- | ------------------------------------------------------------------ |
| `languages`       | `[]`          | Grammars to register                                               |
| `themes`          | `[]`          | Themes to register                                                 |
| `defaultLanguage` | `"plaintext"` | Language ID or alias used by `highlight()`                         |
| `defaultTheme`    | Unset         | Registered theme ID used by `highlight()` and `render()`           |
| `defaultFallback` | `"plaintext"` | Use `"color-lines"` to color whole lines for unavailable languages |
| `maxStateDepth`   | `64`          | Maximum tokenizer stack depth. Use an integer of at least 2.       |

## Highlight code

`highlighter.highlight(code, options?)` tokenizes a string and returns escaped HTML. Calling it with just `code` uses the configured defaults.

| Option        | Default                            | What it does                                                       |
| ------------- | ---------------------------------- | ------------------------------------------------------------------ |
| `lang`        | `defaultLanguage` or `"plaintext"` | Accepts a language ID, alias, or grammar object                    |
| `theme`       | `defaultTheme`                     | Accepts a theme ID or theme object                                 |
| `fallback`    | `defaultFallback` or `"plaintext"` | Accepts `"plaintext"` or `"color-lines"` for unavailable languages |
| `mode`        | `"inline"`                         | Emits inline styles or CSS classes with `"classes"`                |
| `wrap`        | `true`                             | Adds the `<pre><code>` wrappers                                    |
| `classPrefix` | `"tok-"`                           | Prefixes generated token classes                                   |
| `preClass`    | Unset                              | Adds sanitized classes to `<pre>`                                  |
| `codeClass`   | Unset                              | Adds sanitized classes to `<code>`                                 |

## Work with tokens

`highlighter.tokenize(code, language)` accepts a language ID, alias, or grammar object. Each token contains `type`, `value`, `start`, and `end`. Offsets use JavaScript UTF-16 indices with an exclusive end. Joining every `value` reconstructs the source.

```ts
const tokens = highlighter.tokenize("const answer = 42;", "javascript");

const html = highlighter.render(tokens, {
  theme: "yuirinx-noir",
  mode: "classes",
  language: "javascript",
});
```

`highlighter.render(tokens, options?)` shares the theme, mode, wrapper, and class options with `highlight()`. Use `language` to label the `<code>` wrapper. Use `highlight()` when you need the unknown-language fallback.

## Manage languages and themes

| Call                                                | Result                              |
| --------------------------------------------------- | ----------------------------------- |
| `registerLanguage(grammar)`, `registerTheme(theme)` | Adds a grammar or theme             |
| `hasLanguage(id)`, `hasTheme(id)`                   | Returns whether the ID is available |
| `getLanguage(id)`, `getTheme(id)`                   | Returns the object or `undefined`   |
| `listLanguages()`, `listThemes()`                   | Returns the available IDs           |

Language lookups accept aliases. `listLanguages()` returns canonical IDs and always includes `plaintext`.

## CSS and HTML helpers

`themeToCss(theme, options?)` generates a stylesheet for class mode. Set `selector` to scope it, `classPrefix` to match token classes, or `includeContainer: false` to omit the theme's wrapper colors. See [class mode](rendering.md#use-css-classes) for an example.

`escapeHtml(value)` escapes a source string for use as HTML text. Call it on raw token values when writing a custom HTML renderer.

## Shared highlighter

The package root also exports `highlight`, `tokenize`, `render`, `registerLanguage`, and `registerTheme` backed by one shared registry. Use `createHighlighter()` when each caller needs its own configuration.

## Errors

Configuration errors throw `YuirinxError`. Check `error.code` when you need to handle a specific case.

- `YUIRINX_INVALID_OPTION`, `YUIRINX_INVALID_GRAMMAR`
- `YUIRINX_DUPLICATE_LANGUAGE`, `YUIRINX_DUPLICATE_ALIAS`, `YUIRINX_DUPLICATE_THEME`
- `YUIRINX_EMPTY_PATTERN`, `YUIRINX_UNKNOWN_STATE`, `YUIRINX_INCLUDE_CYCLE`, `YUIRINX_STATE_DEPTH_EXCEEDED`
