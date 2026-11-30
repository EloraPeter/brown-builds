# Brown Builds

A multi-page website for Brown Builds, covering construction, engineering, property, and related services.

## Preview locally
Install dependencies with `npm install`, then open `index.html` in a browser or use a static file server. This repository has no app start script.

To rebuild the stylesheet after editing `style.input.css`, run:

```sh
npm run build:css
```

For automatic rebuilds while editing CSS:

```sh
npm run watch:css
```

## Project files
- HTML pages at the repository root provide the company and service pages.
- `style.input.css` is the PostCSS source stylesheet; `style.css` is the generated output.
- `script.js` provides browser-side behavior.
- `images/` contains site assets.

Use the root-relative asset paths with a static server when checking the site.