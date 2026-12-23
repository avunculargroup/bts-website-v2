# Fonts

These are the Latin subsets of four Google Fonts, kept in the repo so the
build never has to download them. Each file is a variable font covering the
weights the site uses.

| File | Family | Weights |
| --- | --- | --- |
| cormorant-garamond-latin.woff2 | Cormorant Garamond | 500 to 600 |
| cormorant-garamond-italic-latin.woff2 | Cormorant Garamond italic | 500 to 600 |
| playfair-display-latin.woff2 | Playfair Display | 400 to 700 |
| dm-sans-latin.woff2 | DM Sans | 400 to 700 |
| jetbrains-mono-latin.woff2 | JetBrains Mono | 400 to 500 |

All four are released under the SIL Open Font License 1.1
(https://openfontlicense.org), which allows bundling them with a website.
They are loaded with `next/font/local` in `src/app/layout.tsx`.
