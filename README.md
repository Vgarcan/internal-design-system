# Internal Design System

A reusable, technology-independent extraction of the visual language used by Advisory Hub. The repository provides production-ready CSS, design tokens, lightweight JavaScript behaviours, an interactive reference website and integration guidance.

The project uses standard HTML, CSS and vanilla JavaScript. It has no build step, package dependency or backend requirement.

## Contents

- [Purpose](#purpose)
- [Source reference](#source-reference)
- [Repository structure](#repository-structure)
- [Use the design system](#use-the-design-system)
- [Design tokens](#design-tokens)
- [Documentation](#documentation)
- [GitHub Pages](#github-pages)
- [Maintenance](#maintenance)
- [Current limitations](#current-limitations)

## Purpose

This repository packages the established Advisory Hub visual identity for reuse by internal applications on different technology stacks. It is a design system and reference implementation. It contains no Advisory Hub business logic, data or Django dependencies.

## Source reference

The extraction is based on the following immutable source reference.

| Item | Value |
| --- | --- |
| Repository | `Vgarcan/TQA_Advisory_HUB` |
| Branch | `main` |
| Commit | `c0ce088b4e03f67f13a2e66695ae36d93f2d6c34` |
| Extracted on | 3 December 2026 |

The source repository was read only and was not modified. [SOURCE_AUDIT.md](docs/SOURCE_AUDIT.md) records the inspected files, extracted classes and intentional adaptations.

## Repository structure

```text
assets/
  css/
    main.css              Public CSS entry point
    tokens.css            Authoritative token source
    fonts.css             Font policy and safe fallback
    base.css              Reset and element defaults
    layout.css            Shared page and grid structures
    utilities.css         Accessibility and utility classes
    components/           Reusable component modules
    themes.css            Dark-mode compatibility rules
    style-guide.css       Documentation-site styles only
  js/
    theme.js              Persistent light and dark modes
    design-system.js      Progressive component behaviours
  tokens/
    tokens.json           Machine-readable mirror of tokens.css
docs/
  SOURCE_AUDIT.md         Extraction provenance and mapping
  LICENSING.md            Font, icon and visual asset review
  LIMITATIONS.md          Deviations and unresolved questions
examples/
  plain-html.html         Minimal framework-independent example
index.html                Interactive reference and GitHub Pages entry
AGENTS.md                 Rules for AI coding agents
DESIGN_BRIEF.md           Formal design and technical brief
```

## Use the design system

Copy the `assets` directory into an application and load the single public stylesheet.

```html
<script src="assets/js/theme.js"></script>
<link rel="stylesheet" href="assets/css/main.css">
```

Load the shared behaviour file near the end of the page when the application uses menus, tabs, messages, toasts or dialogs.

```html
<script src="assets/js/design-system.js" defer></script>
```

The CSS can be served from any static asset pipeline. Relative imports remain within `assets/css`, so the directory can be copied without rewriting URLs.

The interactive guide contains complete examples for plain HTML, Django, React and other server or client frameworks. Framework integrations should render the documented class names rather than duplicate their declarations.

## Design tokens

[`assets/css/tokens.css`](assets/css/tokens.css) is the source of truth. [`assets/tokens/tokens.json`](assets/tokens/tokens.json) is a machine-readable mirror for tooling and inspection.

Changes must begin in `tokens.css`. Update the JSON mirror in the same commit and run `node scripts/validate.mjs` before delivery.

Spacing and type sizes in the source application are established through component declarations rather than named tokens. The guide documents the observed scale without presenting it as a formal token set.

## Documentation

- [DESIGN_BRIEF.md](DESIGN_BRIEF.md) explains the visual identity and technical approach for leadership and developers.
- [AGENTS.md](AGENTS.md) governs adoption by AI coding agents.
- [LICENSING.md](docs/LICENSING.md) records the asset licensing position.
- [LIMITATIONS.md](docs/LIMITATIONS.md) lists deviations and unresolved questions.

## GitHub Pages

The repository root is ready for direct GitHub Pages hosting.

1. Select the `main` branch and repository root in GitHub Pages settings.
2. Save the setting.
3. Open the generated Pages URL after deployment completes.

No build action or package installation is required.

## Maintenance

- Preserve `assets/css/main.css` as the only public stylesheet entry point.
- Keep component rules in their owning module.
- Reuse existing classes and tokens before adding a component.
- Add new components only when a recurring interface need is demonstrated.
- Document provenance and deviations when syncing from Advisory Hub.
- Test light mode, dark mode, keyboard use and narrow layouts after CSS changes.

## Current limitations

The TWK Everett font files and internal brand imagery are excluded because redistribution permission has not been verified. The stack retains TWK Everett as the preferred family for licensed deployments and falls back to Arial, Helvetica and system monospace fonts. See [LICENSING.md](docs/LICENSING.md) for the evidence and adoption options.

The source system does not define a dedicated tooltip component or a named spacing-token scale. The reference site reports these boundaries rather than inventing source components.

