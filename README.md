# Brown Builds

A responsive multi-page website for Brown Builds, covering construction, engineering, property, and related services.

## Preview locally
Install dependencies with `npm ci`, then serve the repository root with any static web server. For example, `npx serve .` makes the site available locally. There is no application server or account/database service.

To rebuild the stylesheet after editing `style.input.css`, run:

```sh
npm run build:css
```

Run the smoke checks with:

```sh
npm test
```

For automatic rebuilds while editing CSS:

```sh
npm run watch:css
```

## Project files
- `index.html` is the home page; the other root HTML pages cover company information, service offerings, project work, careers, consultation, and policies.
- `style.input.css` is the PostCSS source stylesheet; `style.css` is the generated output.
- `script.js` provides browser-side behavior.
- `images/` contains site assets.

Use the root-relative asset paths with a static server when checking the site. The smoke checks verify that each published page has a document language, title, mobile viewport metadata, and a stylesheet link that resolves to a file in the repository. The source of truth for styles is `style.input.css`; rebuild `style.css` after editing it.
