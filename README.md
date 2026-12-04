# IT Kamianets App Framework

IT Kamianets App Framework is the front-end framework family of the ITKP frameworks: single-page apps, websites, and mobile and desktop apps written in Angular, React or Vue. It's also called App ITKP; both names mean the same thing. Any team or GitHub organization can use it.

Website: `app.itkamianets.com`

This repository is the website: the docs, the package catalog, the constructors and the sites and apps built on the framework. The packages themselves live in the [WebArtWork GitHub organization](https://github.com/WebArtWork) and on npm in the `@wawjs` scope.

## Why

Every front end rebuilds the same parts: a theme with light and dark mode, translations, HTTP calls, sign-in, forms, tables, SEO. App ITKP keeps those parts in shared `@wawjs` packages and gives every project the same folders, whatever the framework, so people and AI agents find things in the same place. One web build ships to the web, Android and iOS (Capacitor) and Windows, macOS and Linux (Electron).

## How it's built

```text
styles         css-prime                      design tokens and themes for every UI library
packages       @wawjs/ngx-*, react-*, vue-*   core, HTTP, translations, data and UI per framework
constructors   ngx-default, ngx-bos, ...      starter repositories per framework and kind (site, app)
your project   src/app/                       pages, layouts, features and shared UI
native shells  Capacitor, Electron            Android, iOS and desktop from the same web build
```

Each layer only uses the layers above it. Today the Angular side runs in production (webart.work, the ITKP framework sites, the ngx templates). React and Vue have their UI libraries (react-prime, vue-prime); their core packages and starters, and the Capacitor starters, are planned. The rules every App ITKP repository follows are summarized in the docs (Architecture, Security, Mobile and desktop).

## Site development

The site is Angular 22 with SSR prerendering and Tailwind CSS v4. Ukrainian is the default language, with an English switch.

```bash
npm install
npm start          # dev server
npm run validate   # check the catalog
npm run build      # validate, generate packages.md, prerender, write the sitemap
```

Content lives in data files:

- `src/data/catalog/packages.json`, `constructors.json`, `apps.json`: the catalog
- `src/data/docs/docs.json`: the docs pages
- `src/app/feature/development/`: the Development page, a live view of the shared Web Art Work backlog in Firestore, `angular` category
- `src/data/company/company.json`: site name and Ukrainian SEO
- `src/i18n/ua.json`: Ukrainian translations, keyed by the English text

`src/assets/packages.md` is generated from the catalog on every build, so don't edit it by hand.

The site deploys to GitHub Pages from `master` through `.github/workflows/deploy.yml`.

## License

MIT

## Related

- [IT Kamianets API Framework](https://api.itkamianets.com): the back end, waw modules and starters.
- [IT Kamianets AI Framework](https://ai.itkamianets.com): AI agents from reusable packages.
- [IT Kamianets 3D Engine](https://3d.itkamianets.com): Unity packages for 3D games.
- [IT Kamianets Chain Framework](https://chain.itkamianets.com): Cosmos SDK chains and modules.

## Source

- [WebArtWork on GitHub](https://github.com/WebArtWork): one repository per package and constructor.
- [This site](https://github.com/IT-Kamianets/app.itkamianets.com).
