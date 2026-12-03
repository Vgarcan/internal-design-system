# Source Audit and Extraction Record

## Source reference

| Item | Value |
| --- | --- |
| Source repository | `Vgarcan/TQA_Advisory_HUB` |
| Source branch | `main` |
| Source commit | `c0ce088b4e03f67f13a2e66695ae36d93f2d6c34` |
| Source commit date | 21 November 2026 |
| Extraction date | 3 December 2026 |
| Destination repository | `Vgarcan/internal-design-system` |

The source repository was inspected through its immutable commit reference and was not modified.

## Files studied

The audit covered the following source areas.

- `static/css/tokens.css`, `fonts.css`, `base.css`, `layout.css`, `utilities.css`, `themes.css` and `main.css`
- Every module under `static/css/components/`
- Theme, menu, message, tab strip, navigation and workspace JavaScript under `static/js/`
- `templates/base.html` and shared partials
- Representative workspace, platform, discovery and Project AI templates
- `_projrules/04_frontend_and_design_system.md`

The source rule identifies a frozen prototype under `_agentic_calculator/` as the original visual reference. That prototype is not present on the audited `main` tree. Current CSS and rendered template structures therefore form the verifiable extraction source for this repository.

## Architecture found in the source

The source has one stylesheet entry point and a load-order-sensitive cascade.

```text
main.css
  tokens.css
  fonts.css
  base.css
  layout.css
  utilities.css
  components/*.css
  themes.css
```

`tokens.css` explicitly describes itself as the single source of truth. Components own their responsive and print rules. Templates reuse classes and avoid local style blocks. JavaScript progressively enhances native controls.

## Extraction mapping

| Destination module | Advisory Hub source | Treatment |
| --- | --- | --- |
| `tokens.css` | `static/css/tokens.css` | Preserved as the authoritative values |
| `base.css` | `static/css/base.css` | Preserved with framework-independent selectors |
| `layout.css` | `static/css/layout.css` | Generic grid and page structures retained |
| `utilities.css` | `static/css/utilities.css` | Accessibility and motion utilities retained |
| `buttons.css` | `components/buttons.css` | Existing classes and states retained |
| `forms.css` | `components/forms.css` and Discovery radio tiles | Reusable controls retained |
| `cards.css` | `components/cards.css` | Existing card primitive retained |
| `tables.css` | `components/table.css` | Scroll wrapper and data table retained |
| `badges.css` | Badge section of `components/roadmap.css` | App-specific roadmap rules excluded |
| `feedback.css` | `messages.css`, `toast.css` and notice rules | Existing feedback primitives grouped |
| `navigation.css` | `topbar.css`, `menu.css`, `workspace.css` and `wsnav.css` | Reusable chrome and navigation retained without Django markup |
| `tabs.css` | `tabs.css` and `strip.css` | Tab and narrow strip behaviour retained |
| `progress.css` | Progress rules from `overview.css` | Existing meter and journey patterns retained |
| `dialogs.css` | Reusable dialog shell from `assistant.css` | AI-specific conversation rules excluded |
| `empty-states.css` | Workspace and inventory empty states | Existing honest-state patterns retained |
| `themes.css` | Relevant selectors from `themes.css` | Limited to extracted components |

## Existing component inventory

Verified reusable classes include the following.

- Buttons through `.button`, `.primary`, `.danger`, `.ghost` and `.small`
- Fields through `.field`, `.row`, `.required-badge` and standard input elements
- Radio tiles through `.kind-grid` and `.kind-tile`
- Tables through `.table-scroll` and `table.data`
- Cards through `.card`
- Status through `.badge` and its semantic modifiers
- Messages through `.messages`, `.message` and semantic modifiers
- Toasts through `.toast-region` and `.toast`
- Dropdowns through native `details.app-menu`
- Tabs through `.tabs`, `.tab`, `.view`, `.wstabs` and `.tab-strip`
- Navigation through `.topbar`, `.topnav`, `.workspace-shell` and `.wsside`
- Progress through `.status-meter` and `.status-meter-fill`
- Dialogs through `.assistant-dialog`
- Empty states through `.workspace-empty` and `.inventory-empty`

## Source boundaries

- There is no dedicated tooltip component.
- There is no named spacing-token scale.
- Checkbox presentation is browser-native in the audited reusable layer.
- The source contains application-specific styles that are intentionally excluded from the distributable set.
- The source font files and brand artwork require licensing confirmation before redistribution.

## Validation approach

The extracted declarations were compared against the source files. The interactive guide renders every included component in both themes. Automated validation checks local links, token parity, required accessibility hooks and JavaScript syntax.

