# Deviations and Limitations

## Intentional deviations

| Area | Source behaviour | Extracted behaviour | Reason |
| --- | --- | --- | --- |
| Typography assets | Bundled TWK Everett WOFF2 files | Family retained in the stack, files omitted, Arial fallback used | Redistribution permission is unverified |
| Brand assets | Advisory Hub logo and raster backgrounds | Text wordmark and token-based gradients | Reuse permission is unverified and the new repository is application-neutral |
| Theme storage | `advisory-hub-theme` local storage key | `internal-design-system-theme` key | Removes application-specific naming |
| CSS scope | Includes all product-specific modules | Includes the reusable component subset | Removes business and application-specific presentation |
| Template layer | Django inheritance and template tags | Static semantic HTML | Required for framework independence and GitHub Pages |
| JavaScript | Includes authentication, API and application state | Includes only interface behaviour | Removes backend and business dependencies |

## Unresolved questions

- Whether the organisation's TWK Everett licence permits redistribution through a shared internal repository.
- Whether the Advisory Hub logo and background artwork are approved for use across unrelated internal products.
- Which licence should govern this destination repository if it is ever shared outside the organisation.

## Existing source boundaries

The following items are not defined as reusable components in the audited source.

- A dedicated tooltip component.
- A formal spacing-token scale.
- A standalone framework package for React, Django or another stack.
- A custom checkbox primitive beyond the browser-native control.

The guide reports these boundaries so future additions can be governed deliberately.

## Visual validation limit

The original frozen prototype referenced by the source rules is absent from the audited `main` tree. Validation therefore compares the extraction with current source CSS and representative current templates. Licensed font files and excluded brand imagery also prevent pixel-identical standalone rendering.

