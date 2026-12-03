# Licensing Review

## Summary

The repository redistributes CSS, HTML examples and original documentation. It does not redistribute the TWK Everett font binaries, the Advisory Hub logo or the source background artwork.

## Typography

Advisory Hub uses TWK Everett and TWK Everett Mono. WELTKERN® identifies TWK Everett as a commercial typeface designed by Nolan Paparelli and offers OTF, TTF, WOFF and WOFF2 formats. Its licensing terms state that the font software remains owned by WELTKERN® and that use rights depend on the acquired licence.

The audited source repository contains WOFF2 files but no licence receipt, organisation entitlement or redistribution grant. Those files are excluded from this repository. A licensed adopting application may host the files through its own approved asset pipeline and add local `@font-face` declarations.

Official sources follow.

- WELTKERN® licensing terms. https://weltkern.com/licensing-terms
- TWK Everett typeface and credits. https://weltkern.com/typefaces/twk-everett
- WELTKERN® credit guidance. https://weltkern.com/support/typefaces/should-the-font-be-credited-in-a-project

Suggested credit for a licensed deployment follows the publisher's requested form.

> © TWK Everett designed by Nolan Paparelli, published by WELTKERN®.

The repository fallback is `Arial, Helvetica, sans-serif` with `Courier New, monospace` for mono roles. This changes text metrics and is recorded as a visual deviation.

## Icons

The audited interface does not load an identified third-party icon font or icon package. It uses CSS-drawn chevrons, menu bars, dots and compact text marks. The extracted examples preserve that approach and introduce no external icon dependency.

If an adopting application adds an icon library, its licence, attribution and redistribution terms must be reviewed separately. The addition must also be documented as an extension rather than an existing Advisory Hub component.

## Logo and background artwork

The Advisory Hub source references an SVG logo and branded background images. The audited repository does not include evidence that those assets may be repackaged for broader internal distribution. They are excluded here.

The reference site uses a text wordmark and CSS gradients built from existing colour tokens. This preserves the structural identity without redistributing brand artwork. An approved organisation asset package can replace the wordmark and gradient when ownership and reuse scope are confirmed.

## Repository licence

No licence file was found in the audited source tree and no software licence has been selected for this destination repository. Repository ownership and access controls govern current use. Technical leadership should select an internal or open-source licence before external distribution.

