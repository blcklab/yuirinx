# Custom languages

A grammar groups ordered regular expressions into named states. Start with one state for simple syntax.

```ts
import { createHighlighter, type Grammar } from "@blcklab/yuirinx";

const mini: Grammar = {
  id: "mini",
  aliases: ["mn"],
  states: {
    root: {
      rules: [
        { type: "comment", pattern: /#[^\r\n]*/ },
        { type: "keyword", pattern: /\b(?:let|print)\b/ },
        { type: "number", pattern: /\b\d+\b/ },
        { type: "variable", pattern: /\b[A-Za-z_]\w*\b/ },
        { type: "operator", pattern: /=/ },
      ],
    },
  },
};

const highlighter = createHighlighter({ languages: [mini] });
const tokens = highlighter.tokenize("let count = 42", "mini");
```

Yuirinx tests rules in order at the current offset. Put specific patterns first so `let` matches the keyword rule before the variable rule. Yuirinx makes expressions sticky and advances after every match. Write patterns that consume at least one character.

## Track multiline or nested syntax

The default starting state is `root`. Set `initialState` to start elsewhere. Use `push` to enter a new state, `pop` to return to a previous one, or `next` to replace the active state.

```ts
const states: Grammar["states"] = {
  root: {
    rules: [{ type: "string", pattern: /"/, push: "quoted" }],
  },
  quoted: {
    rules: [
      { type: "string.escape", pattern: /\\./ },
      { type: "string", pattern: /"/, pop: true },
      { type: "string", pattern: /[^"\\]+/ },
    ],
    fallbackType: "string",
  },
};
```

A state's `fallbackType` classifies unmatched text and defaults to `plain`. Use `{ include: "shared" }` to insert another state's rules at that position in the list.

## Make a rule context-aware

Use `when(match, context)` to accept a regex match only in the right context. A rule can also use callbacks for `type`, `push`, and `next`. The context contains the source, language, active state, state stack, and character offset.

Use familiar token types such as `keyword`, `string`, `number`, and `comment`. A theme can style more specific names such as `string.escape`.

## Test your grammar

Check that joining the token values reproduces the input and that important tokens get the expected types. Include unfinished strings, Unicode, and long lines. Prefer state transitions and match expressions that consume short chunks when a single pattern would backtrack across the source.
