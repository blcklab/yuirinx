# Languages and aliases

Import each grammar you use from `@blcklab/yuirinx/lang/<id>`. The named export matches the ID. Register it to use the ID or an alias when highlighting.

```ts
import { createHighlighter } from "@blcklab/yuirinx";
import { python } from "@blcklab/yuirinx/lang/python";

const highlighter = createHighlighter({ languages: [python] });
const html = highlighter.highlight("print('hello')", { lang: "py" });
```

IDs and aliases are case-insensitive. Every highlighter already has `plaintext`. Unknown IDs fall back to plain text by default.

| Language     | ID           | Aliases                   |
| ------------ | ------------ | ------------------------- |
| Bash         | `bash`       | `sh`, `shell`, `zsh`      |
| C            | `c`          | `h`                       |
| C++          | `cpp`        | `c++`, `cc`, `cxx`, `hpp` |
| C#           | `csharp`     | `cs`, `c#`                |
| CSS          | `css`        |                           |
| Dart         | `dart`       |                           |
| Dockerfile   | `dockerfile` | `docker`                  |
| Go           | `go`         | `golang`                  |
| GraphQL      | `graphql`    | `gql`                     |
| HTML         | `html`       | `htm`                     |
| INI / dotenv | `ini`        | `dotenv`, `properties`    |
| Java         | `java`       |                           |
| JavaScript   | `javascript` | `js`, `mjs`, `cjs`        |
| JSON / JSONC | `json`       | `jsonc`                   |
| JSX          | `jsx`        | `react`                   |
| Kotlin       | `kotlin`     | `kt`, `kts`               |
| Markdown     | `markdown`   | `md`, `mdown`             |
| Nginx        | `nginx`      |                           |
| PHP          | `php`        | `php8`                    |
| Plaintext    | `plaintext`  | `text`, `txt`, `plain`    |
| Python       | `python`     | `py`                      |
| Ruby         | `ruby`       | `rb`                      |
| Rust         | `rust`       | `rs`                      |
| SCSS         | `scss`       | `sass`                    |
| SQL          | `sql`        |                           |
| Svelte       | `svelte`     |                           |
| Swift        | `swift`      |                           |
| TOML         | `toml`       |                           |
| TSX          | `tsx`        | `typescriptreact`         |
| TypeScript   | `typescript` | `ts`, `mts`, `cts`        |
| Vue SFC      | `vue`        |                           |
| XML          | `xml`        | `xhtml`, `svg`            |
| YAML         | `yaml`       | `yml`                     |

The compatibility entry `@blcklab/yuirinx/lang/shell` exports the Bash grammar as `shell`. Register either import once.
