# Limitations

Yuirinx uses regular expressions and a state stack to classify source text. This works well for code samples, documentation, and previews.

- Syntax that depends on context can receive approximate colors. Examples include JavaScript regex literals, JSX and TypeScript angle brackets, C++ templates, shell quoting, and Python f-strings.
- Mixed-language files get lexical highlighting. Expect simpler handling of embedded HTML scripts and styles, Vue and Svelte components, PHP boundaries, and nested Markdown.
- Yuirinx returns HTML or tokens. Your app supplies editor behavior, line numbers, copy buttons, and DOM integration.

Use a parser or language server when your app needs an AST, type checking, semantic tokens, or incremental editor updates.
