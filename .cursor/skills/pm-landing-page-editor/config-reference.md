# `.pm-editor.yml` Config Reference

Optional per-repo config file placed at the repository root. When present, the agent uses its values instead of auto-detecting. Every field is optional — omit any field to let the agent discover it automatically.

---

## Full Example

```yaml
pages:
  landing: src/components/
  pricing: src/pages/pricing.tsx
  about: src/pages/about.tsx

styling: tailwind

content_files:
  - src/i18n/en.json
  - content/landing.mdx

pr:
  base_branch: main
  branch_prefix: content/
  reviewers:
    - alice
    - bob
  labels:
    - content-change
    - non-dev

verify:
  lint: npm run lint
  build: npm run build
  typecheck: npx tsc --noEmit

protected:
  - src/lib/**
  - src/api/**
  - src/server/**
  - .env*
  - "*.config.*"
```

---

## Field Reference

### `pages`

Map of logical page names to their file/directory paths. Helps the agent locate the right files without scanning the entire repo.

| Key | Type | Description |
|-----|------|-------------|
| `<page-name>` | `string` | Path to the page's component file or directory. Relative to repo root. |

**Default behavior**: If omitted, the agent discovers pages using framework routing conventions.

```yaml
pages:
  landing: src/components/
  pricing: src/pages/pricing.tsx
```

When a PM says "update the pricing page," the agent goes directly to `src/pages/pricing.tsx`.

---

### `styling`

The CSS framework or approach used in the project.

| Value | Description |
|-------|-------------|
| `auto` | Auto-detect (default) |
| `tailwind` | Tailwind CSS utility classes |
| `css-modules` | CSS/SCSS Modules (`.module.css`) |
| `scss` | Global SCSS/Sass files |
| `styled-components` | styled-components CSS-in-JS |
| `emotion` | Emotion CSS-in-JS |
| `plain-css` | Plain CSS files |

**Default**: `auto`

```yaml
styling: tailwind
```

This hint helps the agent know how to modify styles (e.g., editing Tailwind classes vs. editing a `.scss` file).

---

### `content_files`

List of file paths where user-facing content lives separately from components (i18n files, MDX content, JSON data).

| Type | Description |
|------|-------------|
| `string[]` | Array of file paths relative to repo root. Supports glob patterns. |

**Default behavior**: If omitted, the agent checks for `i18n/`, `locales/`, `messages/`, and `content/` directories. If none found, assumes content is inline in components.

```yaml
content_files:
  - src/i18n/en.json
  - content/**/*.mdx
```

When content files are specified, text changes are applied to these files instead of editing component source code.

---

### `pr`

Pull request configuration.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `base_branch` | `string` | auto-detect (`main` or `master`) | Branch to create PRs against |
| `branch_prefix` | `string` | `content/` | Prefix for branch names |
| `reviewers` | `string[]` | none | GitHub usernames to auto-assign as reviewers |
| `labels` | `string[]` | none | Labels to add to the PR |

```yaml
pr:
  base_branch: main
  branch_prefix: content/
  reviewers:
    - alice
    - bob
  labels:
    - content-change
```

---

### `verify`

Commands to run for verifying changes don't break the build.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `lint` | `string` | auto-detect from `package.json` scripts | Lint command |
| `build` | `string` | auto-detect from `package.json` scripts | Build command |
| `typecheck` | `string` | `npx tsc --noEmit` if TypeScript detected | Type-check command |

```yaml
verify:
  lint: pnpm run lint
  build: pnpm run build
  typecheck: pnpm run typecheck
```

**Default behavior**: The agent reads `package.json` `scripts` and looks for `lint`, `build`, and `typecheck` entries. Uses the detected package manager as the runner.

---

### `protected`

Glob patterns for files the agent must never edit. If a requested change would touch a protected file, the agent refuses and explains why.

| Type | Description |
|------|-------------|
| `string[]` | Array of glob patterns relative to repo root |

```yaml
protected:
  - src/lib/**
  - src/api/**
  - src/server/**
  - .env*
  - "*.config.*"
```

**Default**: No paths are protected (but the agent will still refuse out-of-scope changes like backend logic regardless).
