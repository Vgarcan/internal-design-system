# AI Agent Instructions — Internal Design System

## Purpose

Use this repository as the design authority when building or refactoring an application that must align with the Internal Design System.

## Mandatory starting procedure

1. Read `README.md`, `DESIGN_BRIEF.md` and this file.
2. Read `assets/css/main.css` to understand the import order.
3. Inspect `assets/css/tokens.css` before writing any colour, font, radius or shadow declaration.
4. Search `assets/css/components/` and `index.html` for an existing class and rendered example.
5. Record which components and tokens the implementation will reuse.

## Mandatory design principles

- Preserve the dark structural chrome, quiet content surfaces, square geometry and mint accent.
- Use hierarchy, spacing and typography to organise information.
- Keep controls direct and labels explicit.
- Represent success, warning, danger and information with the established semantic tokens and text labels.
- Show honest empty, unavailable and planned states.
- Keep synthetic demonstration content out of production applications.

## Component reuse rules

- Reuse an existing component class before creating CSS.
- Render the documented HTML structure when a component depends on its child selectors.
- Compose components with layout utilities. Do not copy declarations into application stylesheets.
- Do not rename design-system classes inside wrappers or framework components.
- Do not rebuild a component with framework utility classes.
- Do not present an undocumented variation as an established design-system state.
- Keep application-specific layout and business state outside this repository.

## CSS architecture

- Load `assets/css/main.css` as the single design-system entry point.
- Treat `assets/css/tokens.css` as the authoritative token source.
- Preserve the import order in `main.css`.
- Place reusable component rules in `assets/css/components/`.
- Keep each component's responsive and print rules in its own file.
- Use `assets/css/style-guide.css` only for the documentation website. Do not ship its `guide-` classes as product components.

## Naming conventions

- Preserve existing class names such as `.button`, `.field`, `.card`, `.badge`, `.message`, `.table-scroll`, `.wstabs`, `.workspace-shell` and `.assistant-dialog`.
- Use component names that describe interface roles rather than a specific application or data model.
- Use `is-` for temporary or stateful modifiers, as in `.is-leaving` or `.is-rail-collapsed`.
- Use semantic modifier names for durable variants, as in `.primary`, `.danger`, `.success` and `.warning`.
- Keep JavaScript hooks in `data-*` attributes when behaviour does not need a styling class.

## Tokens and values

- Use an existing custom property for every available colour, font, radius and shadow.
- Do not introduce a duplicate alias for an existing token.
- Do not add a token for a one-off value.
- Update `assets/tokens/tokens.json` in the same change when `tokens.css` changes.
- Document whether a new token is inherited from Advisory Hub or introduced by this repository.

## Accessibility requirements

- Use semantic elements before ARIA roles.
- Keep the skip link and a focusable main content target.
- Provide a visible label for every form control.
- Keep mouse interactions available to keyboard users.
- Use `aria-current` for current navigation and `aria-selected` for tabs.
- Use native `<dialog>` for modal interaction and return focus to its opener.
- Put transient notifications in an `aria-live="polite"` region.
- Preserve visible focus styles.
- Support `prefers-reduced-motion`.
- Never communicate state by colour alone.

## Responsive behaviour

- Prevent body-level horizontal scrolling.
- Wrap wide data in `.table-scroll` and make the wrapper keyboard focusable.
- Verify the application shell at desktop, tablet and phone widths.
- Keep primary actions reachable without hiding essential navigation.
- Let content reflow. Do not shrink text below the established scale to force a layout to fit.

## Introducing a new component

A new component is allowed only when no existing component or composition meets a recurring interface need.

1. Record the unmet need and at least two expected uses.
2. Check the Advisory Hub source and this repository again for an existing pattern.
3. Define semantic HTML and keyboard behaviour before visual styling.
4. Add the component to one owning CSS module.
5. Use existing tokens and document any genuinely new token.
6. Add rendered states, usage guidance and copyable markup to `index.html`.
7. Cover light mode, dark mode, narrow layouts, reduced motion and print where relevant.
8. Update `DESIGN_BRIEF.md`, `README.md` or `docs/LIMITATIONS.md` when the system boundary changes.
9. Run the validation and browser checks described in `README.md`.

## Prohibited duplication

Do not paste design-system declarations into application CSS, CSS-in-JS, a React component, a Django template or inline `style` attributes. Import the system and render its classes. Where an application requires a local exception, document the reason and scope it to the application without redefining the component.

## Framework guidance

Django templates should load `main.css` through the static asset system and emit the documented HTML. React components should use `className` with the same classes and retain native element semantics. Other frameworks should follow the same boundary. This repository remains the CSS and behaviour source rather than becoming a separate component package for each framework.

