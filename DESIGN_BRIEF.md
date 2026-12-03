# Internal Design System — Design Brief

## Contents

- [Purpose](#purpose)
- [Visual identity](#visual-identity)
- [Design philosophy](#design-philosophy)
- [Technical implementation](#technical-implementation)
- [Typography](#typography)
- [Colour](#colour)
- [Shape, borders and depth](#shape-borders-and-depth)
- [Components](#components)
- [Layouts and responsive behaviour](#layouts-and-responsive-behaviour)
- [Accessibility](#accessibility)
- [Governance](#governance)
- [Licensing position](#licensing-position)

## Purpose

The Internal Design System packages the established Advisory Hub visual language for consistent use across internal company applications. It supplies reusable tokens, CSS components, lightweight behaviours and documented layout patterns while remaining independent of application frameworks and business domains.

This brief is based on Advisory Hub `main` at commit `c0ce088b4e03f67f13a2e66695ae36d93f2d6c34`.

## Visual identity

The identity combines restrained editorial typography, square-edged controls, dark structural chrome and a vivid mint-green accent. Content surfaces stay quiet and information-dense. The hierarchy comes from spacing, typography, borders and state colour rather than decoration.

The main characteristics are listed below.

- Dark application chrome using black and charcoal.
- Mint green `#82ffcf` for primary action, current location and positive progress.
- Warm red `#ef6461` and amber `#f6bf4f` for risk and attention.
- White and near-white content surfaces separated by one-pixel rules.
- Mostly square corners with a two-pixel radius token available for limited use.
- Light-weight headings paired with compact uppercase monospace labels.
- Dense layouts that preserve breathing room and internal scrolling for wide data.

## Design philosophy

The source implementation reveals four governing principles.

1. **Clarity before decoration.** Components make status, hierarchy and action explicit.
2. **Shared rules before local fixes.** Reusable styling belongs in the design system and application templates reuse its classes.
3. **Progressive enhancement.** Native HTML remains usable when JavaScript is unavailable.
4. **Honest interfaces.** Empty, unavailable and planned states are described directly instead of appearing as broken controls.

## Technical implementation

The system uses standard CSS custom properties, modular stylesheets and vanilla JavaScript. `assets/css/main.css` is the public entry point. Its import order is deliberate because source components contain equal-specificity rules whose order affects the rendered result.

`assets/css/tokens.css` is authoritative. Component modules consume those values and retain the established Advisory Hub class names wherever the extracted component remains reusable. Documentation-only selectors use the `guide-` prefix and live outside the distributable component layer.

The JavaScript layer provides theme persistence and progressive behaviours for native elements. It does not render application data or depend on a backend.

## Typography

The intended primary family is TWK Everett with TWK Everett Mono for compact labels, state chips and technical metadata. The source uses light and regular weights, typically `300` and `400`, with heavier browser-synthesised emphasis in data labels.

| Role | Established treatment |
| --- | --- |
| Body | 14px, weight 300, line height 1.45 |
| Page heading | 22px, weight 400, tight letter spacing |
| Card heading | 17px, weight 300 |
| Compact heading | 14px, weight 300 |
| Eyebrow and badge | 9px to 10px, uppercase mono, weight 400 |
| Supporting text | 11px to 13px, muted colour |

The font binaries are excluded from this repository. Licensed applications may supply them through their own asset pipeline. The safe fallback stack is Arial, Helvetica and sans-serif with Courier New for mono roles.

## Colour

Colour is semantic as well as visual. Green represents current, successful and primary states. Red marks destructive or unresolved risk. Amber marks work in progress or attention. Blue-grey carries informational and next-step states.

Both light and dark themes use the same token names. The dark theme changes content surfaces and readable text values while retaining the black structural chrome and mint accent.

## Shape, borders and depth

The design uses one-pixel borders to define structure. Buttons, inputs, cards and data regions are predominantly square. Pill shapes are reserved for small counts or specialised status controls. Shadows remain subtle on content cards and stronger on floating menus or dialogs.

Three shadow tokens are available for normal surfaces, floating elements and dialogs. Their use should reflect actual elevation and interaction.

## Components

The extracted reusable set includes buttons, fields, select controls, native checkbox controls, radio tiles, cards, tables, badges, persistent messages, notices, toasts, details-based dropdowns, tabs, workspace navigation, sidebars, progress meters, native dialogs and empty states.

The source system has no dedicated tooltip component. Product teams should use visible help text or accessible disclosure content until a recurring tooltip need is designed and reviewed.

## Layouts and responsive behaviour

The core grid uses twelve columns. Application pages can combine a 230px navigation rail with a flexible content column. At widths below 940px the shell becomes a single column and navigation becomes horizontal or dialog-based. At 620px toolbars and multi-column form rows collapse for phone layouts.

Wide tables remain inside a focusable `.table-scroll` region. The document body must not gain horizontal overflow. This constraint is part of the source design rule and is preserved here.

## Accessibility

Components use semantic HTML and expose current navigation through `aria-current`. Dialogs use the native `<dialog>` element. Message and toast regions use live-region semantics. Keyboard focus uses the mint brand colour with sufficient thickness and spacing.

Interactive elements must remain operable by keyboard. Motion is removed or shortened when `prefers-reduced-motion` is active. Colour must be supported by text, placement or shape so that state never depends on colour alone.

## Governance

`assets/css/main.css` remains the public entry point. New reusable styles belong in the component that owns them. A new component requires evidence of repeated need, an accessible example, light and dark coverage, responsive behaviour and documentation.

Teams should adopt classes and tokens directly. Copying declarations into application stylesheets creates drift and is prohibited by [AGENTS.md](AGENTS.md).

## Licensing position

TWK Everett is commercial font software published by WELTKERN®. The source repository does not contain evidence that its licence permits redistribution through this independent repository. Font files are therefore excluded pending written confirmation or an applicable organisation licence.

The source uses CSS-drawn marks and inline interface symbols rather than an identified third-party icon set. Internal logo and background artwork are excluded pending confirmation of reuse rights. Full evidence and fallback guidance appear in [LICENSING.md](docs/LICENSING.md).

