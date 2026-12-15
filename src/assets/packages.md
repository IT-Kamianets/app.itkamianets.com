# IT Kamianets App Framework: packages

Every package of the IT Kamianets App Framework (also called App ITKP): what it does, what it depends on, and how to install it. Use this file to choose packages for a new site or app in Angular, React or Vue.

- Website: https://app.itkamianets.com
- Source: https://github.com/WebArtWork
- This file: https://app.itkamianets.com/packages.md (generated from the website catalog on every build)

32 packages: 1 Styles, 19 Angular, 4 React, 4 Vue, 4 Capacitor. 11 constructors, 3 apps.

## How the framework is built

```text
styles         css-prime                      design tokens and themes for every UI library
packages       @wawjs/ngx-*, react-*, vue-*   core, HTTP, translations, data and UI per framework
constructors   ngx-default, ngx-bos, ...      starter repositories per framework and kind (site, app)
your project   src/app/                       pages, layouts, features and shared UI
native shells  Capacitor, Electron            Android, iOS and desktop from the same web build
```

Every project uses the same folders (pages, layouts, feature, shared, data, i18n) in Angular, React and Vue. Code that two projects need goes into a `@wawjs` package instead of being copied.

## Using packages

**Start a project from a constructor.** Clone its starter repository under your project's name and follow its AGENTS.md.

**Add a package.** `npm install @wawjs/<name>`, then read its AI.md in node_modules before using it. Node.js 24 LTS.

**Change a framework package through a pull request** on its repository. Full flow: https://app.itkamianets.com/docs/build-an-app

## Packages at a glance

### Styles

Design tokens, themes and CSS shared by the Angular, React and Vue UI libraries.

| Package | What it does | Depends on |
|---|---|---|
| [`css-prime`](#css-prime) | The framework-neutral styling engine behind ngx-prime and vue-prime: design tokens, theme presets, component styles and helpers, published as the @wawjs/css-prime-* packages. | - |

### Angular

Angular libraries (@wawjs/ngx-*): core, HTTP, translations, data, UI and template support.

| Package | What it does | Depends on |
|---|---|---|
| [`ngx-core`](#ngx-core) | The base of every Angular app in the family: SSR-safe storage, page metadata, OS detection, an event emitter, DOM helpers, signal resources and common pipes. | - |
| [`ngx-http`](#ngx-http) | HTTP calls with a shared base URL and headers, signal HTTP resources, and a network service that tracks whether the API is reachable. | `ngx-core` |
| [`ngx-translate`](#ngx-translate) | Runtime translations and language state on signals: a translate directive, a service with placeholder interpolation, language detection and persistence. | `ngx-core` |
| [`ngx-translate-firebase`](#ngx-translate-firebase) | Custom translations stored in Firestore on top of ngx-translate: a service, a translation key selector and a ready admin page. | `ngx-core`, `ngx-translate`, `ngx-ui` |
| [`ngx-ui`](#ngx-ui) | The Angular component library of the family: about 30 accessible components, modal, alert and confirm services, a theme service with design tokens, and a startup screen. | `ngx-core`, `ngx-translate` |
| [`ngx-crud`](#ngx-crud) | Signal-based CRUD collections for API documents with local cache, optimistic updates and an offline mutation queue, plus a reusable CRUD table. | `ngx-core`, `ngx-http`, `ngx-ui` |
| [`ngx-form`](#ngx-form) | Schema-driven dynamic forms for Angular: a JSON form schema, a renderer built on Angular Signal Forms, and promise-based form modals. | `ngx-core`, `ngx-crud`, `ngx-http`, `ngx-ui` |
| [`ngx-socket`](#ngx-socket) | A Socket.IO client service for Angular: one configured connection, event listeners that survive reconnects and emits queued until the socket is ready. | - |
| [`ngx-datetime`](#ngx-datetime) | Date and time helpers for Angular: a TimeService for formatting, time zones and date math, and accessible calendar and date picker components. | `ngx-core` |
| [`ngx-map`](#ngx-map) | Google Maps and address search for Angular: a map component, an address field with autocomplete and a geocoding service over a Photon API. | `ngx-core`, `ngx-http`, `ngx-ui` |
| [`ngx-rtc`](#ngx-rtc) | A small WebRTC helper for Angular: one service for the camera and microphone stream and for peer connections with offers, answers and ICE candidates. | - |
| [`ngx-ace`](#ngx-ace) | The Ace code editor for Angular: a component with a two-way value, a directive for direct control and lazy loading of modes and themes. | - |
| [`ngx-fabric`](#ngx-fabric) | Fabric.js canvas for Angular, plus a ready image crop editor in a modal that returns a base64 image. | `ngx-ui` |
| [`ngx-tinymce`](#ngx-tinymce) | The TinyMCE rich text editor for Angular as a form control, loaded from your own assets only in the browser. | - |
| [`ngx-feedback`](#ngx-feedback) | Feedback chats on every page of an Angular app: press a key combination and talk about the page you are on. | `ngx-fabric` |
| [`ngx-prime`](#ngx-prime) | An MIT-licensed Angular 22 UI library with about 90 components, continued from the last open PrimeNG v21 code and styled by css-prime. | `css-prime` |
| [`ngx-default`](#ngx-default) | The support package of the ngx-default site template: SEO helpers for route meta, canonical URLs and title suffixes. | `ngx-core` |
| [`ngx-bos`](#ngx-bos) | The support package of the ngx-bos business app template: config, users and roles, guards, file uploads, form field components and admin pages for CRM apps. | `ngx-core`, `ngx-crud`, `ngx-ace`, `ngx-fabric`, `ngx-form`, `ngx-http`, `ngx-tinymce`, `ngx-translate`, `ngx-ui` |
| [`ngx-horeca`](#ngx-horeca) | The support package of the ngx-horeca site template: typed content services for menus, dishes, events, rooms, offers and other hospitality data. | `ngx-translate` |

### React

React libraries (@wawjs/react-*).

| Package | What it does | Depends on |
|---|---|---|
| [`react-core`](#react-core) | The base of every React app in the family: SSR-safe storage, page meta and JSON-LD, OS detection, an event emitter, light and dark mode and the startup screen. | - |
| [`react-translate`](#react-translate) | Translations for React apps and pre-rendered sites, with the English text as the key and the saved language applied after hydration. | `react-core` |
| [`react-default`](#react-default) | The package of the React site constructor: SEO helpers, the schema.org block of a business and the pre-render step that writes every page, the sitemap, robots.txt and llms.txt. | `react-core` |
| [`react-prime`](#react-prime) | An MIT-licensed React UI library with about 90 components, continued from the last open PrimeReact 10.9.9 code. | - |

### Vue

Vue libraries (@wawjs/vue-*).

| Package | What it does | Depends on |
|---|---|---|
| [`vue-core`](#vue-core) | The base of every Vue app in the family: SSR-safe storage, page meta and JSON-LD through @unhead/vue, OS detection, an event emitter, light and dark mode and the startup screen. | - |
| [`vue-translate`](#vue-translate) | Translations for Vue apps and pre-rendered sites, with the English text as the key and the saved language applied after hydration. | `vue-core` |
| [`vue-default`](#vue-default) | The package of the Vue site constructor: SEO helpers, the schema.org block of a business and the vite-ssg options that write every page, 404.html, the sitemap, robots.txt and llms.txt. | `vue-core` |
| [`vue-prime`](#vue-prime) | An MIT-licensed Vue 3 UI library with 80+ components, continued from the last open PrimeVue 4.5.5 code and styled by css-prime. | `css-prime` |

### Capacitor

Capacitor plugins (@wawjs/capacitor-*) for Android, iOS, the web and Electron, used from any framework.

| Package | What it does | Depends on |
|---|---|---|
| [`capacitor-sqlite`](#capacitor-sqlite) | SQLite for Capacitor apps on Android, iOS, the web and Electron, with one API on every platform. | - |
| [`capacitor-msauth`](#capacitor-msauth) | Microsoft sign-in (MSAL) for Capacitor apps on Android, iOS, the web and Electron. | - |
| [`capacitor-google-maps`](#capacitor-google-maps) | Google Maps for Capacitor apps on Android, iOS, the web and Electron, built for many custom markers. | - |
| [`capacitor-llm`](#capacitor-llm) | Language models for Capacitor apps: on the device when it has a model, on a server when it does not. | - |

## Constructors

A constructor is a starter repository for one framework and one kind of project: a prerendered site or a browser app that can ship to Android, iOS and desktop.

### Angular site

The starter for marketing and business sites: Angular 22 with SSR prerendering, Tailwind CSS 4 and Material Icons. The site owns its pages, content and company profile; shared behavior comes from the @wawjs/ngx-default package. Every ITKP framework site starts here.

| | |
|---|---|
| Framework | angular |
| Kind | site: A prerendered landing site on Angular 22 |
| Platforms | Web |
| Status | released |
| Built with it | ai.itkamianets.com, api.itkamianets.com, 3d.itkamianets.com, chain.itkamianets.com, app.itkamianets.com |
| Starts with | [`ngx-default`](#ngx-default), [`ngx-core`](#ngx-core), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Adds when needed | [`ngx-http`](#ngx-http), [`ngx-form`](#ngx-form) |
| Your project | `<project>.<domain>` |
| Starter repository | https://github.com/WebArtWork/ngx-default |
| Page | https://app.itkamianets.com/constructors/ngx-default |

### HoReCa site

The starter for hospitality businesses: a warm, prerendered Angular 22 site with menus, rooms, events, bookings and reviews. HoReCa contracts and services come from @wawjs/ngx-horeca; the site owns its content.

| | |
|---|---|
| Framework | angular |
| Kind | site: A site for restaurants, cafés and hotels |
| Platforms | Web |
| Status | released |
| Built with it | - |
| Starts with | [`ngx-horeca`](#ngx-horeca), [`ngx-core`](#ngx-core), [`ngx-http`](#ngx-http), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Adds when needed | [`ngx-form`](#ngx-form), [`ngx-map`](#ngx-map) |
| Your project | `<venue>.<domain>` |
| Starter repository | https://github.com/WebArtWork/ngx-horeca |
| Page | https://app.itkamianets.com/constructors/ngx-horeca |

### Business app

The starter for browser apps behind a sign-in: guest, user and admin areas, customers, orders, products and tasks, on the WAW services and an API ITKP back end. Reusable BOS contracts, guards and pages come from @wawjs/ngx-bos; each business owns its routes, roles and dashboards.

| | |
|---|---|
| Framework | angular |
| Kind | app: A CRM and business operating system on Angular 22 |
| Platforms | Web, Android, iOS and desktop: planned |
| Status | released |
| Built with it | - |
| Starts with | [`ngx-bos`](#ngx-bos), [`ngx-core`](#ngx-core), [`ngx-http`](#ngx-http), [`ngx-crud`](#ngx-crud), [`ngx-form`](#ngx-form), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Adds when needed | [`ngx-socket`](#ngx-socket), [`ngx-map`](#ngx-map), [`ngx-ace`](#ngx-ace), [`ngx-fabric`](#ngx-fabric), [`ngx-tinymce`](#ngx-tinymce), [`ngx-datetime`](#ngx-datetime) |
| Your project | `<business>-app` |
| Starter repository | https://github.com/WebArtWork/ngx-bos |
| Page | https://app.itkamianets.com/constructors/ngx-bos |

### Admin app on ngx-prime

A free admin template built with the ngx-prime component library and css-prime themes: layout, menu, dashboards and data pages. It shows how an app looks when it uses ngx-prime instead of ngx-ui. Not yet aligned with the App ITKP project structure.

| | |
|---|---|
| Framework | angular |
| Kind | app: An Angular 22 admin template on ngx-prime |
| Platforms | Web |
| Status | in progress |
| Built with it | - |
| Starts with | [`ngx-prime`](#ngx-prime), [`css-prime`](#css-prime) |
| Adds when needed | - |
| Your project | `<project>-admin` |
| Starter repository | https://github.com/WebArtWork/ngx-prime-default.webart.work |
| Page | https://app.itkamianets.com/constructors/ngx-prime-default |

### Sakai admin on ngx-prime

Web Art Work’s fork of the MIT-licensed Sakai admin template, migrated from PrimeNG to ngx-prime and css-prime. Live at ngx-prime-sakai.webart.work. Not yet aligned with the App ITKP project structure.

| | |
|---|---|
| Framework | angular |
| Kind | app: The Sakai admin template, moved to ngx-prime and Angular 22 |
| Platforms | Web |
| Status | in progress |
| Built with it | - |
| Starts with | [`ngx-prime`](#ngx-prime), [`css-prime`](#css-prime) |
| Adds when needed | - |
| Your project | `<project>-admin` |
| Starter repository | https://github.com/WebArtWork/ngx-prime-sakai.webart.work |
| Page | https://app.itkamianets.com/constructors/ngx-prime-sakai |

### Butterfly admin on ngx-prime

A business operating system template built on ngx-prime, started from ngx-bos: a CRM app with a component reference and a theme configurator. Not deployed yet and not yet aligned with the App ITKP project structure.

| | |
|---|---|
| Framework | angular |
| Kind | app: A business app template on ngx-prime, in progress |
| Platforms | Web |
| Status | in progress |
| Built with it | - |
| Starts with | [`ngx-prime`](#ngx-prime), [`css-prime`](#css-prime) |
| Adds when needed | - |
| Your project | `<project>-app` |
| Starter repository | https://github.com/WebArtWork/ngx-prime-butterfly.webart.work |
| Page | https://app.itkamianets.com/constructors/ngx-prime-butterfly |

### React site

The React counterpart of the Angular site: React 19, Vite and React Router with every page pre-rendered to static HTML and hydrated, Tailwind CSS 4, a flag language menu, light and dark mode, and the company profile in one JSON file. Shared behavior comes from the @wawjs/react-default package.

| | |
|---|---|
| Framework | react |
| Kind | site: A pre-rendered business site on React 19 |
| Platforms | Web |
| Status | released |
| Built with it | react.webart.work, react.itkamianets.com, react.ternopil.space |
| Starts with | [`react-default`](#react-default), [`react-core`](#react-core), [`react-translate`](#react-translate), [`react-prime`](#react-prime) |
| Adds when needed | - |
| Your project | `<project>.<domain>` |
| Starter repository | https://github.com/WebArtWork/react-default |
| Page | https://app.itkamianets.com/constructors/react-default |

### Vue site

The Vue counterpart of the Angular site: Vue 3 single-file components, Vite, Vue Router and vite-ssg with every page pre-rendered to static HTML and hydrated, Tailwind CSS 4, a flag language menu, light and dark mode, and the company profile in one JSON file. Shared behavior comes from the @wawjs/vue-default package.

| | |
|---|---|
| Framework | vue |
| Kind | site: A pre-rendered business site on Vue 3 |
| Platforms | Web |
| Status | released |
| Built with it | vue.webart.work, vue.itkamianets.com, vue.ternopil.space |
| Starts with | [`vue-default`](#vue-default), [`vue-core`](#vue-core), [`vue-translate`](#vue-translate), [`vue-prime`](#vue-prime) |
| Adds when needed | - |
| Your project | `<project>.<domain>` |
| Starter repository | https://github.com/WebArtWork/vue-default |
| Page | https://app.itkamianets.com/constructors/vue-default |

### Angular mobile and desktop app

A planned starter for Angular apps that ship to phones and computers: the Angular app starter plus Capacitor projects for Android and iOS and the Capacitor Electron platform from Capawesome for Windows, macOS and Linux, all from the same web build. On desktop the sandbox, context isolation, a strict Content Security Policy and validated IPC are always on.

| | |
|---|---|
| Framework | angular |
| Kind | app: One Angular build for the web, Android, iOS and desktop |
| Platforms | Web, Android (Capacitor), iOS (Capacitor), Windows, macOS and Linux (Electron) |
| Status | planned |
| Built with it | - |
| Starts with | [`ngx-core`](#ngx-core), [`ngx-http`](#ngx-http), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Adds when needed | - |
| Your project | `<project>-app` |
| Starter repository | https://github.com/WebArtWork/ngx-capacitor |
| Page | https://app.itkamianets.com/constructors/ngx-capacitor |

### React mobile and desktop app

A planned starter for React apps that ship to phones and computers: the React app starter plus Capacitor projects for Android and iOS and the Capacitor Electron platform from Capawesome for Windows, macOS and Linux, all from the same web build. On desktop the sandbox, context isolation, a strict Content Security Policy and validated IPC are always on.

| | |
|---|---|
| Framework | react |
| Kind | app: One React build for the web, Android, iOS and desktop |
| Platforms | Web, Android (Capacitor), iOS (Capacitor), Windows, macOS and Linux (Electron) |
| Status | planned |
| Built with it | - |
| Starts with | [`react-core`](#react-core), [`react-prime`](#react-prime) |
| Adds when needed | - |
| Your project | `<project>-app` |
| Starter repository | https://github.com/WebArtWork/react-capacitor |
| Page | https://app.itkamianets.com/constructors/react-capacitor |

### Vue mobile and desktop app

A planned starter for Vue apps that ship to phones and computers: the Vue app starter plus Capacitor projects for Android and iOS and the Capacitor Electron platform from Capawesome for Windows, macOS and Linux, all from the same web build. On desktop the sandbox, context isolation, a strict Content Security Policy and validated IPC are always on.

| | |
|---|---|
| Framework | vue |
| Kind | app: One Vue build for the web, Android, iOS and desktop |
| Platforms | Web, Android (Capacitor), iOS (Capacitor), Windows, macOS and Linux (Electron) |
| Status | planned |
| Built with it | - |
| Starts with | [`vue-core`](#vue-core), [`vue-prime`](#vue-prime) |
| Adds when needed | - |
| Your project | `<project>-app` |
| Starter repository | https://github.com/WebArtWork/vue-capacitor |
| Page | https://app.itkamianets.com/constructors/vue-capacitor |

## Apps

Sites and apps built on the framework. Their own pages and features live outside this catalog.

### webart.work

The company site of Web Art Work: services, solutions, pricing, startups and partners, prerendered on Angular 22 with the @wawjs packages, in Ukrainian and English.

| | |
|---|---|
| Status | released |
| Address | https://webart.work |
| Repository | https://github.com/WebArtWork/webart.work |
| Constructor | Angular site |
| Framework packages | [`ngx-core`](#ngx-core), [`ngx-fabric`](#ngx-fabric), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Platforms | Web |
| Page | https://app.itkamianets.com/apps/webart-work |

### ITKP framework sites

One Angular site per framework, each cloned from the one before: a catalog of packages, constructors and products, docs, a generated packages.md for AI agents, and an open development page. All are prerendered and served from GitHub Pages.

| | |
|---|---|
| Status | released |
| Address | https://ai.itkamianets.com |
| Repository | https://github.com/IT-Kamianets/ai.itkamianets.com |
| Constructor | Angular site |
| Framework packages | [`ngx-default`](#ngx-default), [`ngx-core`](#ngx-core), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Platforms | Web |
| Page | https://app.itkamianets.com/apps/itkp-sites |

### Agent App

A browser app on the ngx-default template: Google sign-in, projects saved to the account and a streaming chat with an AI agent, its tool calls and approvals. It is the AI ITKP app starter, and the first App ITKP project meant for phones and desktop.

| | |
|---|---|
| Status | in progress |
| Address | - |
| Repository | https://github.com/IT-Kamianets/ai-constructor-app |
| Constructor | Angular site |
| Framework packages | [`ngx-default`](#ngx-default), [`ngx-core`](#ngx-core), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Platforms | Web, Android, iOS and desktop: planned |
| Page | https://app.itkamianets.com/apps/agent-app |

## Styles

Design tokens, themes and CSS shared by the Angular, React and Vue UI libraries.

### css-prime

The framework-neutral styling engine behind ngx-prime and vue-prime: design tokens, theme presets, component styles and helpers, published as the @wawjs/css-prime-* packages.

| | |
|---|---|
| npm | `@wawjs/css-prime-styles` |
| Status | v1.1.1 |
| Depends on | nothing |
| Used by | [`ngx-prime`](#ngx-prime), [`vue-prime`](#vue-prime) |
| Repository | https://github.com/WebArtWork/css-prime |
| Page | https://app.itkamianets.com/packages/css-prime |

**Purpose.** css-prime continues the last MIT-licensed PrimeUIX code (0.7.0) after the upstream repository was archived. It holds what the Prime component libraries share: the theme engine that turns design tokens into CSS variables, the Aura, Lara, Material and Nora presets, the style of every component, and small DOM, motion, form and locale helpers. Angular and Vue libraries build on it, so a theme written once works in both.

**Usage.** You rarely import css-prime directly. Install @wawjs/css-prime-themes next to ngx-prime or vue-prime, pass a preset such as Aura to the library config, and use definePreset from @wawjs/css-prime-themes to change tokens.

**Includes:**

- Nine packages on npm under @wawjs: forms, headless, locale, mcp, motion, styled, styles, themes and utils.
- All packages are at 1.1.0 except headless, which is experimental at 0.1.0.
- ngx-prime 22.0.6 and vue-prime 4.5.5 depend on css-prime-styled, css-prime-styles and css-prime-utils.
- Four theme presets ship in css-prime-themes: Aura, Lara, Material and Nora.

**API:**

| Member | What it does |
|---|---|
| `definePreset(...presets)` | Builds a new preset from a base preset and your token overrides. |
| `updatePreset(...presets)` | Changes tokens of the active preset at runtime. |
| `updatePrimaryPalette(palette)` | Replaces the primary color palette at runtime. |
| `updateSurfacePalette(palette)` | Replaces the surface (background) palette at runtime. |
| `usePreset(...presets)` | Switches the app to another preset. |
| `@wawjs/css-prime-themes/aura` | The default preset; lara, material and nora are imported the same way. |
| `Theme, ThemeService (css-prime-styled)` | The theme store and event service that component libraries build on. |

**Example:**

```js
import { definePreset } from '@wawjs/css-prime-themes';
import Aura from '@wawjs/css-prime-themes/aura';

export const Brand = definePreset(Aura, {
	semantic: {
		primary: {
			50: '{indigo.50}',
			500: '{indigo.500}',
			900: '{indigo.900}'
		}
	}
});

// Angular: provideNgxPrime({ theme: { preset: Brand } })
// Vue: app.use(PrimeVue, { theme: { preset: Brand } })
```

**Install:**

```text
npm install @wawjs/css-prime-styles
```

Requirements:

- A component library that consumes it: ngx-prime or vue-prime
- Install only the packages your integration needs

## Angular

Angular libraries (@wawjs/ngx-*): core, HTTP, translations, data, UI and template support.

### ngx-core

The base of every Angular app in the family: SSR-safe storage, page metadata, OS detection, an event emitter, DOM helpers, signal resources and common pipes.

| | |
|---|---|
| npm | `@wawjs/ngx-core` |
| Status | v22.0.19 |
| Depends on | nothing |
| Used by | [`ngx-http`](#ngx-http), [`ngx-translate`](#ngx-translate), [`ngx-translate-firebase`](#ngx-translate-firebase), [`ngx-ui`](#ngx-ui), [`ngx-crud`](#ngx-crud), [`ngx-form`](#ngx-form), [`ngx-datetime`](#ngx-datetime), [`ngx-map`](#ngx-map), [`ngx-default`](#ngx-default), [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-core |

**Purpose.** Apps keep needing the same small services: save a value in localStorage without breaking prerender, set the title and Open Graph tags per route, show the right download button for the visitor's OS. ngx-core gives each of them one guarded implementation, configured once with provideNgxCore(). It depends on no other framework package, so every other ngx package can build on it.

**Usage.** Add provideNgxCore() to the application providers with store and meta settings, then inject StoreService, MetaService, OsService or EmitterService where needed. Import the standalone pipes and directives one by one.

**Includes:**

- Published on npm as @wawjs/ngx-core 22.0.17, built from the ngx-packages monorepo.
- Used by the ngx-default, ngx-bos, ngx-horeca and ngx-design templates and by the webart.work site.
- MetaService writes title, description, Open Graph, Twitter and itemprop tags, and can read them from route data when applyFromRoutes is on.
- OsService detects the OS and form factor on the server from request headers and refines it in the browser with User-Agent Client Hints.
- No unit tests yet; behaviour is checked in the ngx-core-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxCore(config)` | Registers the package with store and meta settings. |
| `StoreService` | SSR-safe key-value storage over localStorage, with JSON helpers and a key prefix. |
| `ngxResource(options)` | A signal resource that can read from and cache into StoreService under a key. |
| `MetaService` | Sets title, description, image and robots, and mirrors them to Open Graph and Twitter tags. |
| `OsService` | Signals with the detected operating system, version and form factor. |
| `EmitterService` | Emits and listens to named app events as Observables. |

**Example:**

```js
import { provideNgxCore } from '@wawjs/ngx-core';

export const appConfig = {
	providers: [
		provideNgxCore({
			store: { prefix: 'app' },
			meta: {
				applyFromRoutes: true,
				defaults: { title: 'My app', description: 'Angular app' },
			},
		}),
	],
};

// In a component or service
const os = inject(OsService);
const store = inject(StoreService);

if (os.isWindows()) {
	await store.set('download', 'windows');
}
```

**Install:**

```text
npm install @wawjs/ngx-core
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later

### ngx-http

HTTP calls with a shared base URL and headers, signal HTTP resources, and a network service that tracks whether the API is reachable.

| | |
|---|---|
| npm | `@wawjs/ngx-http` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core) |
| Used by | [`ngx-crud`](#ngx-crud), [`ngx-form`](#ngx-form), [`ngx-map`](#ngx-map), [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-http |

**Purpose.** An app that talks to an API ITKP back end needs the same setup everywhere: one base URL, auth headers that survive a reload, a way to retry after an error and to know when the device is offline. ngx-http wraps Angular HttpClient with that setup, configured once with provideNgxHttp(). ngx-crud builds its collections on top of it.

**Usage.** Add provideNgxHttp() with the API URL and optional network probe settings. Use ngxHttpResource() for reads in components, and HttpService for posts, updates and deletes.

**Includes:**

- Published on npm as @wawjs/ngx-http 22.0.17, built from the ngx-packages monorepo.
- Used by the ngx-bos and ngx-horeca templates.
- Headers and a URL set at runtime are kept in localStorage and restored on the next start; removeUrl() returns to the configured URL.
- NetworkService pauses its periodic checks while the page is hidden.
- No unit tests yet; behaviour is checked in the ngx-http-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxHttp(config)` | Registers the package with http (url, headers) and network settings. |
| `ngxHttpResource(request, options?)` | A signal HTTP GET resource that uses the shared base URL and headers. |
| `HttpService` | get, post, put, patch and delete against the configured API URL. |
| `HttpService.set(key, value)` | Sets a shared header for all later requests and keeps it after a reload. |
| `HttpService.errors` | A list of error handlers; a handler can call retry() to repeat the request. |
| `NetworkService` | Signals with the connection status and latency, and recheckNow() for a manual check. |

**Example:**

```js
import { provideHttpClient } from '@angular/common/http';
import { HttpService, ngxHttpResource, provideNgxHttp } from '@wawjs/ngx-http';

export const appConfig = {
	providers: [
		provideHttpClient(),
		provideNgxHttp({
			http: { url: 'https://api.example.com', headers: {} },
		}),
	],
};

// In a component
readonly projects = ngxHttpResource<Project[]>(() => '/api/project/get', {
	defaultValue: [],
});

private readonly _http = inject(HttpService);

signIn(token: string): void {
	this._http.set('Authorization', 'Bearer ' + token);
}
```

**Install:**

```text
npm install @wawjs/ngx-http
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later
- Angular HttpClient (provideHttpClient)

### ngx-translate

Runtime translations and language state on signals: a translate directive, a service with placeholder interpolation, language detection and persistence.

| | |
|---|---|
| npm | `@wawjs/ngx-translate` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core) |
| Used by | [`ngx-translate-firebase`](#ngx-translate-firebase), [`ngx-ui`](#ngx-ui), [`ngx-bos`](#ngx-bos), [`ngx-horeca`](#ngx-horeca) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-translate |

**Purpose.** Framework sites and apps switch language without a reload and prerender each language for SEO. ngx-translate keeps the active language and every translated text as signals, loads JSON files from the i18n folders and remembers the visitor's choice. Pages with a lot of text load their own files only when they open.

**Usage.** Add provideTranslate() with the default language, the language list and the i18n folder or inline translations. Mark text in templates with the translate directive, or call TranslateService.translate() in code.

**Includes:**

- Published on npm as @wawjs/ngx-translate 22.0.17, built from the ngx-packages monorepo.
- Used by the ngx-default, ngx-bos, ngx-horeca and ngx-design templates and by the webart.work site.
- Accepts object maps, Translate[] lists and compact string arrays ordered like the default language file.
- getFileTranslations() lists the texts that come from files, without custom texts set at runtime.
- No unit tests yet; behaviour is checked in the ngx-translate-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideTranslate(config)` | Registers languages, the default language, i18n folders and inline translations. |
| `[translate] directive` | Translates an element's text; [vars] fills {{key}} placeholders. |
| `TranslateService.translate(text)` | Returns a signal with the text in the active language. |
| `TranslateService.setLanguage(code)` | Switches the language and loads its translations. |
| `TranslateService.loadExtraTranslations(paths)` | Loads extra i18n folders or files, for example for one page. |
| `LanguageService` | Active language signal, language list, validation and persistence. |
| `provideLanguage(config)` | Language state only, without translations. |

**Example:**

```js
import { provideTranslate } from '@wawjs/ngx-translate';

export const appConfig = {
	providers: [
		provideTranslate({
			defaultLanguage: 'en',
			languages: ['en', 'ua'],
			detectLanguage: true,
			translations: {
				en: { Save: 'Save', counter: 'You have {{count}} items' },
				ua: { Save: 'Зберегти', counter: 'У вас {{count}} елементів' },
			},
		}),
	],
};

// In a template
// <button translate="Save"></button>
// <p translate="counter" [vars]="{ count: 5 }"></p>
```

**Install:**

```text
npm install @wawjs/ngx-translate
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later

### ngx-translate-firebase

Custom translations stored in Firestore on top of ngx-translate: a service, a translation key selector and a ready admin page.

| | |
|---|---|
| npm | `@wawjs/ngx-translate-firebase` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-translate-firebase |

**Purpose.** Translation files ship with the build, so changing a phrase means a new release. ngx-translate-firebase lets an editor override any text from an admin page: entries live in a Firestore collection and are laid over the file texts at runtime with TranslateService.setOne(). The package never imports the Firebase SDK; the app passes in its own Firestore helpers.

**Usage.** Add provideTranslateFirebase() after provideTranslate(), with a firestore function that returns the Firestore helpers. Mount translateFirebaseRoutes on a guarded admin route. List in folders every i18n folder that pages load on demand.

**Includes:**

- Published on npm as @wawjs/ngx-translate-firebase 22.0.17 on 2026-11-21, its first release.
- Works in the ngx-translate-firebase-app demo with an in-memory Firestore stand-in.
- No template or site uses it yet, and it has no unit tests.
- Nothing reads Firestore during SSR.

**API:**

| Member | What it does |
|---|---|
| `provideTranslateFirebase(config)` | Registers the Firestore helpers, collection, i18n folders and auto-load setting. |
| `TranslateFirebaseService` | Loads, adds, saves, upserts and removes custom translation entries. |
| `TranslateFirebaseService.entries` | A signal with every custom entry: source text and text per language. |
| `translateFirebaseRoutes` | Routes for the admin page; the app adds its own guard. |
| `TranslateKeySelectComponent` | wtranslate-key-select: a select of keys from the translation files. |

**Example:**

```js
import { provideTranslate } from '@wawjs/ngx-translate';
import { provideTranslateFirebase } from '@wawjs/ngx-translate-firebase';

export const appConfig = {
	providers: [
		provideTranslate({ defaultLanguage: 'en', languages: ['en', 'ua'], folder: '/i18n/' }),
		provideTranslateFirebase({
			firestore: async () => {
				const fs = await import('firebase/firestore');
				return {
					db: fs.getFirestore(),
					collection: fs.collection,
					doc: fs.doc,
					getDocs: fs.getDocs,
					addDoc: fs.addDoc,
					setDoc: fs.setDoc,
					deleteDoc: fs.deleteDoc,
				};
			},
			folders: ['/i18n/', '/i18n/articles/'],
		}),
	],
};

// app.routes.ts
export const routes: Routes = [
	{
		path: 'admin/translations',
		canActivate: [adminGuard],
		loadChildren: () =>
			import('@wawjs/ngx-translate-firebase').then((m) => m.translateFirebaseRoutes),
	},
];
```

**Install:**

```text
npm install @wawjs/ngx-translate-firebase
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later
- A Firebase project with Firestore, set up by the app, and security rules for the translations collection

### ngx-ui

The Angular component library of the family: about 30 accessible components, modal, alert and confirm services, a theme service with design tokens, and a startup screen.

| | |
|---|---|
| npm | `@wawjs/ngx-ui` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-translate`](#ngx-translate) |
| Used by | [`ngx-translate-firebase`](#ngx-translate-firebase), [`ngx-crud`](#ngx-crud), [`ngx-form`](#ngx-form), [`ngx-map`](#ngx-map), [`ngx-fabric`](#ngx-fabric), [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-ui |

**Purpose.** Every app needs buttons, inputs, selects, tables, modals and a dark mode, and they should look and behave the same across templates. ngx-ui provides them with BEM styles driven by CSS custom properties, so an app restyles them through its own tokens without Tailwind. Components follow WAI-ARIA patterns for keyboard and screen reader users.

**Usage.** Add provideNgxUi() with the theme modes, density and radius, and include node_modules/@wawjs/ngx-ui/styles.css in angular.json before the app styles. Import each component or directive where it is used, and inject ModalService, AlertService or ConfirmService for dialogs.

**Includes:**

- Published on npm as @wawjs/ngx-ui 22.0.17, built from the ngx-packages monorepo.
- Used by the ngx-default, ngx-bos, ngx-horeca and ngx-design templates and by the webart.work site.
- The only package in ngx-packages with tests: 9 Vitest specs with axe-core accessibility checks.
- An accessibility pass against WCAG 2.2 AA covers modal, select, menu, tabs, accordion, table, input, tooltip and alert.
- ButtonComponent is deprecated in favour of the wbutton directive on native buttons and links.

**API:**

| Member | What it does |
|---|---|
| `provideNgxUi(config)` | Registers the theme: modes, density, radius and token overrides. |
| `ThemeService` | Mode, density and radius signals with setMode(), setDensity(), setRadius() and nextTheme(). |
| `ModalService.show(options)` | Opens a component in a modal; extra options are passed to it as properties. |
| `AlertService` | Shows toast alerts: info, success, warning, error and question. |
| `ConfirmService.confirm(options)` | Asks the user to confirm with accept and reject callbacks. |
| `ButtonDirective` | button[wbutton] or a[wbutton]: styled native buttons and links. |
| `TableComponent` | wtable: sortable, paged data table with row actions. |
| `provideStartupTask(name, task)` | Adds work the startup screen waits for before the app is shown. |

**Example:**

```js
import { AlertService, ConfirmService, provideNgxUi } from '@wawjs/ngx-ui';

export const appConfig = {
	providers: [
		provideNgxUi({
			mode: 'light',
			modes: ['light', 'dark'],
			density: 'comfortable',
			radius: 'rounded',
			lightTokens: { primary: '#2563eb' },
		}),
	],
};

// In a component
private readonly _alert = inject(AlertService);
private readonly _confirm = inject(ConfirmService);

remove(): void {
	this._confirm.confirm({
		message: 'Delete this project?',
		accept: () => this._alert.success({ text: 'Project deleted' }),
	});
}
```

**Install:**

```text
npm install @wawjs/ngx-ui
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later
- @angular/cdk 22 or later

### ngx-crud

Signal-based CRUD collections for API documents with local cache, optimistic updates and an offline mutation queue, plus a reusable CRUD table.

| | |
|---|---|
| npm | `@wawjs/ngx-crud` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-http`](#ngx-http), [`ngx-ui`](#ngx-ui) |
| Used by | [`ngx-form`](#ngx-form), [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-crud |

**Purpose.** Admin apps on an API ITKP back end repeat the same code for every collection: fetch a page, create, update, delete, keep the list in sync and survive a lost connection. ngx-crud puts that in one base class, CrudService. A feature service extends it with the collection name and gets signals, caching and retries; CrudComponent turns it into a table with edit and delete actions.

**Usage.** Add provideNgxCore() and provideNgxCrud() with the API URL. Create a service per collection that extends CrudService with the collection name, then read documents() or getSignal() in components and call create, update and delete.

**Includes:**

- Published on npm as @wawjs/ngx-crud 22.0.17, built from the ngx-packages monorepo.
- Used by the ngx-bos template for its user and file features.
- Only connection failures are retried; rejected mutations roll back their optimistic change and leave the queue.
- getSignal() and the signal helpers are safe inside computed() and effect().
- No unit tests yet; behaviour is checked in the ngx-crud-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxCrud(config)` | Registers the HTTP and network settings used by CRUD services. |
| `CrudService<Document>` | Base class for a collection: CRUD calls, signals, cache and offline queue. |
| `documents` | A signal with the loaded documents of the collection. |
| `getSignal(docOrId)` | A writable signal for one document, created on first use. |
| `checkUser(userId)` | Scopes the cached collection to the current user. |
| `CrudComponent` | Base for CRUD table pages configured with TableConfig. |

**Example:**

```js
import { Service } from '@angular/core';
import { CrudDocument, CrudService } from '@wawjs/ngx-crud';

export interface Project extends CrudDocument<Project> {
	name: string;
}

@Service()
export class ProjectService extends CrudService<Project> {
	constructor() {
		super({ name: 'project' });
	}
}

// In a component
readonly projectService = inject(ProjectService);
readonly projects = this.projectService.documents;

ngOnInit(): void {
	this.projectService.get().subscribe();
}

add(name: string): void {
	this.projectService.create({ name } as Project).subscribe();
}
```

**Install:**

```text
npm install @wawjs/ngx-crud
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later
- An API with waw-style CRUD routes, such as one built on API ITKP

### ngx-form

Schema-driven dynamic forms for Angular: a JSON form schema, a renderer built on Angular Signal Forms, and promise-based form modals.

| | |
|---|---|
| npm | `@wawjs/ngx-form` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-crud`](#ngx-crud), [`ngx-http`](#ngx-http), [`ngx-ui`](#ngx-ui) |
| Used by | [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-form |

**Purpose.** Admin panels need many similar forms, and writing each one by hand is slow. ngx-form describes a form as data: a list of components with a name, a key, props and validation flags. FormService turns that schema into a signal form, and the wform component renders it with field templates the app registers once (Input, Select, File and so on). The same schema can open in a modal and resolve a Promise with the submitted values. Schemas can also be stored in the API through the form CRUD service, so admins can edit forms without a release.

**Usage.** Add provideNgxForm() to the app providers. Register a template for each field type with FormService.addTemplateComponent, then render a schema with <wform [config]="schema" (wSubmit)="save($event)" />, or call FormService.modal(schema) to show it in a modal.

**Includes:**

- Published on npm as @wawjs/ngx-form 22.0.17, built from the ngx-packages monorepo.
- Builds one Signal Forms tree per formId and applies the required flag from the schema as a validator.
- FormService extends CrudService for the form collection, so schemas can live in the API.
- Used by the ngx-bos template and by the @wawjs/ngx-bos package for its user, form and file screens.
- Has a demo app, ngx-form-app, in the monorepo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxForm(config?)` | Registers the package config; optional appId, modalService and replacement modal components. |
| `FormService.form(schema, initial?)` | Returns the signal form for a schema (id, model, form, schema), created once per formId. |
| `FormService.modal(schema, buttons?, submition?)` | Opens the schema in a modal and resolves with the submitted values or the current values on close. |
| `FormService.addTemplateComponent(name, template)` | Registers the TemplateRef that renders fields of the given component name. |
| `FormService.reset(formId, next?)` | Resets a form model to its defaults merged with new values. |
| `<wform>` | Standalone renderer: config input, submition input, wChange and wSubmit outputs. |
| `FormInterface` | Schema type: formId, title, class and a tree of components. |

**Example:**

```js
import { Component, inject } from '@angular/core';
import { FormComponent, FormInterface, FormService } from '@wawjs/ngx-form';

@Component({
	selector: 'app-profile-form',
	imports: [FormComponent],
	template: `<wform [config]="schema" (wSubmit)="save($event)" />`,
})
export class ProfileFormComponent {
	private readonly _formService = inject(FormService);

	readonly schema: FormInterface = {
		formId: 'profile',
		title: 'Profile',
		components: [
			{ name: 'Input', key: 'name', required: true, props: { label: 'Name' } },
			{ name: 'Input', key: 'email', props: { label: 'Email', type: 'email' } },
		],
	};

	save(values: Record<string, unknown>): void {
		console.log(values);
	}

	async edit(): Promise<void> {
		const values = await this._formService.modal<Record<string, unknown>>(this.schema);
		console.log(values);
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-form
```

Requirements:

- Angular 22 or later, including @angular/forms with Signal Forms
- @wawjs/ngx-core, @wawjs/ngx-crud, @wawjs/ngx-http and @wawjs/ngx-ui 22.0.17 or later
- Node.js 24 and npm 11 or later

### ngx-socket

A Socket.IO client service for Angular: one configured connection, event listeners that survive reconnects and emits queued until the socket is ready.

| | |
|---|---|
| npm | `@wawjs/ngx-socket` |
| Status | v22.0.18 |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-socket |

**Purpose.** Live features such as chats, notifications and dashboards need one socket per app, not one per component. ngx-socket keeps that connection in SocketService, configured with provideNgxSocket(). The app passes in the io factory, so socket.io-client can be loaded lazily and the package does not touch the network during SSR.

**Usage.** Add provideNgxSocket() with the socket URL and the io function from socket.io-client. Inject SocketService, subscribe with on() and remove the listener on destroy with the function it returns.

**Includes:**

- Published on npm as @wawjs/ngx-socket 22.0.17, built from the ngx-packages monorepo.
- Configured in the ngx-bos template with a lazily loaded socket.io-client; no ngx-bos screen uses it yet.
- Has no dependency on other framework packages.
- No unit tests yet; behaviour is checked in the ngx-socket-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxSocket(config)` | Registers the socket URL, port, client options and the io factory. |
| `SocketService.on(event, callback)` | Listens to an event; returns a function that removes the listener. |
| `SocketService.off(event, callback?)` | Removes one listener or every listener of an event. |
| `SocketService.emit(event, message, room?)` | Sends a message, queued while the socket is not connected. |
| `SocketService.setUrl(url)` | Connects to another server at runtime. |
| `SocketService.disconnect()` | Closes the connection. |

**Example:**

```js
import { DestroyRef, inject } from '@angular/core';
import { provideNgxSocket, SocketService } from '@wawjs/ngx-socket';
import { io } from 'socket.io-client';

export const appConfig = {
	providers: [provideNgxSocket({ socket: { url: 'https://api.example.com' }, io })],
};

// In a component
private readonly _socket = inject(SocketService);

constructor() {
	const off = this._socket.on('message', (message) => console.log(message));
	inject(DestroyRef).onDestroy(off);
}

send(text: string): void {
	this._socket.emit('message', { text });
}
```

**Install:**

```text
npm install @wawjs/ngx-socket
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later
- socket.io-client installed by the app, and a Socket.IO server

### ngx-datetime

Date and time helpers for Angular: a TimeService for formatting, time zones and date math, and accessible calendar and date picker components.

| | |
|---|---|
| npm | `@wawjs/ngx-datetime` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-datetime |

**Purpose.** Booking forms, reports and schedules need the same date math and a date picker that works with a keyboard. ngx-datetime keeps the math in one TimeService on top of Angular DatePipe and ships a calendar and a picker that follow the WAI-ARIA grid and dialog patterns, with single dates, times and ranges.

**Usage.** Add provideNgxDatetime() with optional format, time zone, locale and first day of week. Inject TimeService for date math, and use ngx-datetime-picker in forms with two-way binding on value.

**Includes:**

- Published on npm as @wawjs/ngx-datetime 22.0.17, built from the ngx-packages monorepo.
- No template or site uses it yet, so it stays in progress.
- The calendar and picker implement keyboard navigation, a focus-trapped panel, Escape to close and focus restore.
- No unit tests yet; behaviour is checked in the ngx-datetime-app demo.

**API:**

| Member | What it does |
|---|---|
| `provideNgxDatetime(config?)` | Registers default format, time zone, locale, names and first day of week. |
| `TimeService.formatDate(date, format?, timezone?)` | Formats a date with Angular DatePipe rules. |
| `TimeService.startOfMonth(date) / endOfMonth(date)` | Month boundaries; the same helpers exist for day, week and year. |
| `TimeService.addDays(date, days)` | Date arithmetic; similar helpers exist for months, years, hours, minutes and seconds. |
| `DatetimePickerComponent` | ngx-datetime-picker: a date, time or range picker bound with [(value)]. |
| `DatetimeCalendarComponent` | ngx-datetime-calendar: an inline, keyboard-operable month calendar. |

**Example:**

```js
import { DatetimePickerComponent, DatetimeRangeValue, provideNgxDatetime, TimeService } from '@wawjs/ngx-datetime';

export const appConfig = {
	providers: [provideNgxDatetime()],
};

// In a component (imports: [DatetimePickerComponent])
// <ngx-datetime-picker mode="date-range" label="Stay" [(value)]="stay" />
private readonly _time = inject(TimeService);

readonly stay = signal<DatetimeRangeValue>({
	start: this._time.startOfMonth(new Date()),
	end: this._time.endOfMonth(new Date()),
});

label(date: Date): string {
	return this._time.formatDate(date, 'd MMMM y');
}
```

**Install:**

```text
npm install @wawjs/ngx-datetime
```

Requirements:

- Angular 22 or later, with RxJS 7.5 or later
- Node.js 24 and npm 11 or later

### ngx-map

Google Maps and address search for Angular: a map component, an address field with autocomplete and a geocoding service over a Photon API.

| | |
|---|---|
| npm | `@wawjs/ngx-map` |
| Status | v22.0.18 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-http`](#ngx-http), [`ngx-ui`](#ngx-ui) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-map |

**Purpose.** Business apps often need a delivery address or a point on a map. ngx-map wraps @angular/google-maps in a lib-map component with markers and click-to-place, and adds lib-address: a search field that suggests addresses as the user types and can open a map picker. Address lookups go through a Photon-compatible endpoint (by default /api/proton on your own API), so the app does not need a paid geocoding key. The map remembers the last user location in localStorage.

**Usage.** Install the package with @angular/google-maps and load the Google Maps script in the app. Add provideNgxMap({ photonUrl }) to the providers, then use <lib-map> to show markers and <lib-address [(address)]="address"> for address input.

**Includes:**

- Published on npm as @wawjs/ngx-map 22.0.17, built from the ngx-packages monorepo, with a demo app ngx-map-app.
- lib-map renders markers, emits clicks and selected markers, and can place a marker on click.
- lib-address suggests addresses from Photon and returns a structured GeoAddress (street, city, region, zip, country, lat, lng).
- Geolocation and localStorage access are guarded for SSR and locked-down browsers.
- No template or site imports it yet: ngx-bos lists it in package.json but does not use it.

**API:**

| Member | What it does |
|---|---|
| `provideNgxMap(config?)` | Sets photonUrl, predictionLimit, lastCenterStorageKey and resolveUserLocation. |
| `<lib-map>` | Google map with center, zoom, height, width, markers and placeMarkerOnClick inputs, mapClick and markerSelected outputs. |
| `<lib-address>` | Address search field with a two-way address model, label, placeholder and a wChange output. |
| `MapService.getPredictions(text)` | Returns up to predictionLimit GeoAddress suggestions for the typed text. |
| `MapService.reverseGeoAddress(lat, lng)` | Returns the nearest GeoAddress for a point, or null. |
| `GeoAddress` | Address type: address, street, city, district, region, zip, country, lat and lng. |

**Example:**

```js
import { Component, signal } from '@angular/core';
import { AddressComponent, GeoAddress, LibMapMarker, MapComponent } from '@wawjs/ngx-map';

@Component({
	selector: 'app-delivery',
	imports: [MapComponent, AddressComponent],
	template: `
		<lib-address label="Delivery address" (wChange)="pick($event)" />
		<lib-map [center]="center()" [markers]="markers()" height="320px" />
	`,
})
export class DeliveryComponent {
	readonly center = signal({ lat: 48.6845, lng: 26.5853 });
	readonly markers = signal<LibMapMarker[]>([]);

	pick(address: GeoAddress): void {
		const position = { lat: address.lat, lng: address.lng };
		this.center.set(position);
		this.markers.set([{ id: 'delivery', position, title: address.address }]);
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-map
```

Requirements:

- Angular 22 or later with @angular/google-maps
- The Google Maps JavaScript API loaded by the app, with its own key
- A Photon-compatible geocoding endpoint, by default /api/proton on the back end
- @wawjs/ngx-core, @wawjs/ngx-http and @wawjs/ngx-ui 22.0.17 or later

### ngx-rtc

A small WebRTC helper for Angular: one service for the camera and microphone stream and for peer connections with offers, answers and ICE candidates.

| | |
|---|---|
| npm | `@wawjs/ngx-rtc` |
| Status | v22.0.18 |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-rtc |

**Purpose.** Video calls need the same WebRTC steps every time: get the local stream, create a peer per participant, exchange an offer and an answer, add ICE candidates and clean up. RtcService keeps those steps in one SSR-safe place and tracks peers by id. Signaling is left to the app, for example over ngx-socket.

**Usage.** Add provideNgxRtc() to the providers. Call initLocalStream() to get the camera and microphone, createPeer(id) for each participant, then send the result of createOffer or createAnswer through your signaling channel and pass the other side's answer and candidates back in.

**Includes:**

- Published on npm as @wawjs/ngx-rtc 22.0.17, built from the ngx-packages monorepo, with a demo app ngx-rtc-app.
- RtcService covers local stream, peer creation, offer, answer, remote answer, ICE candidates and cleanup.
- Every browser call throws or returns early during SSR.
- Not used by any template or site yet.

**API:**

| Member | What it does |
|---|---|
| `provideNgxRtc()` | Registers the package; the config has no options yet. |
| `RtcService.initLocalStream()` | Asks for camera and microphone once and returns the shared MediaStream. |
| `RtcService.createPeer(id)` | Creates an RTCPeerConnection for the id and adds the local tracks. |
| `RtcService.createOffer(id)` | Creates an offer, sets it as the local description and returns it. |
| `RtcService.createAnswer(id, offer)` | Applies the remote offer and returns the local answer. |
| `RtcService.setRemoteAnswer(id, answer)` | Applies the answer from the other side. |
| `RtcService.addIceCandidate(id, candidate)` | Adds an ICE candidate to the peer and logs a warning if it fails. |
| `RtcService.closeAll()` | Closes all peers and stops the local stream. |

**Example:**

```js
import { Service, inject } from '@angular/core';
import { RtcService } from '@wawjs/ngx-rtc';

@Service()
export class CallService {
	private readonly _rtc = inject(RtcService);

	async call(peerId: string, send: (offer: RTCSessionDescriptionInit) => void): Promise<void> {
		await this._rtc.initLocalStream();
		const peer = await this._rtc.createPeer(peerId);
		peer.ontrack = (event) => console.log('remote stream', event.streams[0]);
		send(await this._rtc.createOffer(peerId));
	}

	async onAnswer(peerId: string, answer: RTCSessionDescriptionInit): Promise<void> {
		await this._rtc.setRemoteAnswer(peerId, answer);
	}

	hangUp(): void {
		this._rtc.closeAll();
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-rtc
```

Requirements:

- Angular 22 or later
- A browser with WebRTC and camera and microphone permission
- A signaling channel of your own, such as Socket.IO through ngx-socket

### ngx-ace

The Ace code editor for Angular: a component with a two-way value, a directive for direct control and lazy loading of modes and themes.

| | |
|---|---|
| npm | `@wawjs/ngx-ace` |
| Status | v22.0.18 |
| Depends on | nothing |
| Used by | [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-ace |

**Purpose.** Admin screens sometimes need to edit code, JSON or templates. ngx-ace loads ace-builds only in the browser, so pages still prerender, and loads each language mode and theme only when it is first used. The ace component binds the text with [(value)]; the [ace] directive gives full access to the editor instance.

**Usage.** Add provideNgxAce({ mode, theme }) to the providers for app-wide defaults. Put <ace [(value)]="code" mode="javascript" /> in a template. For other languages, register a loader with registerAceMode before the editor first uses it.

**Includes:**

- Published on npm as @wawjs/ngx-ace 22.0.17, built from the ngx-packages monorepo, with a demo app ngx-ace-app.
- Used by the ngx-bos template, which registers its Ace modes and themes at startup, and by the Ace form field in @wawjs/ngx-bos.
- Ships loaders for the text and javascript modes and the github and clouds themes.
- Returns null instead of loading Ace on the server.

**API:**

| Member | What it does |
|---|---|
| `provideNgxAce(config?)` | Sets default Ace options for every editor; provideAce is an alias. |
| `<ace>` | Editor component with a two-way value and mode, theme, readOnly, disabled and ariaLabel inputs. |
| `[ace]` | Directive that creates the editor on any element and exposes the same inputs and events. |
| `registerAceMode(mode, loader)` | Registers a dynamic import for a language mode, loaded on first use. |
| `registerAceTheme(theme, loader)` | Registers a dynamic import for a theme, loaded on first use. |
| `AceConfigInterface` | The Ace editor options accepted by the provider and the config input. |

**Example:**

```js
import { Component, signal } from '@angular/core';
import { AceComponent, registerAceMode } from '@wawjs/ngx-ace';

registerAceMode('json', () => import('ace-builds/src-noconflict/mode-json'));

@Component({
	selector: 'app-script-editor',
	imports: [AceComponent],
	template: `<ace [(value)]="code" mode="javascript" theme="github" ariaLabel="Script" />`,
})
export class ScriptEditorComponent {
	readonly code = signal('console.log("Hello");');
}
```

**Install:**

```text
npm install @wawjs/ngx-ace
```

Requirements:

- Angular 22 or later
- ace-builds, installed with the package

### ngx-fabric

Fabric.js canvas for Angular, plus a ready image crop editor in a modal that returns a base64 image.

| | |
|---|---|
| npm | `@wawjs/ngx-fabric` |
| Status | v22.1.0 |
| Depends on | [`ngx-ui`](#ngx-ui) |
| Used by | [`ngx-feedback`](#ngx-feedback), [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-fabric |

**Purpose.** Avatars, product photos and banners need cropping before upload. ngx-fabric gives a fabric component and directive for canvas work, and a crop editor that can move, zoom, rotate, flip and skew the photo inside a fixed frame, with undo and redo. The editor opens through FabricCropModalService and calls onCrop with the result. injectFabricCropModalService loads the editor code only when the user opens it.

**Usage.** Get a lazy opener with injectFabricCropModalService() in a field initializer. When the user picks a photo, await it and call open({ image, aspectRatio, onCrop }). Use result.base64 to upload or show the cropped image.

**Includes:**

- Published on npm as @wawjs/ngx-fabric 22.0.17, built from the ngx-packages monorepo, with a demo app ngx-fabric-app.
- Used by webart.work for avatar cropping and by the file field in @wawjs/ngx-bos.
- The crop result is rendered from the canvas, so rotation and skew are kept in the output.
- All toolbar strings can be replaced through labels, so the editor can be translated.

**API:**

| Member | What it does |
|---|---|
| `provideNgxFabric(config?)` | Sets default Fabric canvas options; provideFabric is an alias. |
| `injectFabricCropModalService()` | Returns a function that lazily loads FabricCropModalService on first call. |
| `FabricCropModalService.open(options)` | Opens the crop editor in an ngx-ui modal and returns the Modal handle. |
| `FabricCropModalOptions` | image, title, aspectRatio, format, quality, output size, maxEdge, tools, labels, onCrop and onCancel. |
| `FabricCropResult` | The cropped image: base64, format, width and height. |
| `<fabric>` | Canvas component with data, zoom, width, height and disabled inputs and canvas events. |

**Example:**

```js
import { Component } from '@angular/core';
import { FabricCropResult, injectFabricCropModalService } from '@wawjs/ngx-fabric';

@Component({
	selector: 'app-avatar-picker',
	template: `<input type="file" accept="image/*" (change)="pick($event)" aria-label="Avatar" />`,
})
export class AvatarPickerComponent {
	private readonly _cropper = injectFabricCropModalService();

	async pick(event: Event): Promise<void> {
		const file = (event.target as HTMLInputElement).files?.[0];
		if (!file) return;

		const cropper = await this._cropper();
		cropper.open({
			image: file,
			title: 'Crop your avatar',
			aspectRatio: 1,
			format: 'webp',
			maxEdge: 512,
			onCrop: (result: FabricCropResult) => console.log(result.base64),
		});
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-fabric
```

Requirements:

- Angular 22 or later
- @wawjs/ngx-ui 22.0.17 or later, for the modal
- fabric 7, installed with the package

### ngx-tinymce

The TinyMCE rich text editor for Angular as a form control, loaded from your own assets only in the browser.

| | |
|---|---|
| npm | `@wawjs/ngx-tinymce` |
| Status | v22.0.18 |
| Depends on | nothing |
| Used by | [`ngx-bos`](#ngx-bos) |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-tinymce |

**Purpose.** Content editors need rich text for articles, product descriptions and emails. The tinymce component implements ControlValueAccessor, so it works with Angular forms, and loads the TinyMCE script from a URL you control instead of the TinyMCE cloud. Defaults for every editor come from the provider; each instance can override them.

**Usage.** Copy the TinyMCE build into the app assets. Add provideNgxTinymce({ baseURL, fileName, config }) to the providers, then bind <tinymce [(ngModel)]="html" /> or use it with a form control.

**Includes:**

- Published on npm as @wawjs/ngx-tinymce 22.0.17, built from the ngx-packages monorepo, with a demo app ngx-tinymce-app.
- Used by the ngx-bos template and by the Tinymce form field in @wawjs/ngx-bos.
- Does not bundle TinyMCE: the app serves the script and the package injects it on first use.

**API:**

| Member | What it does |
|---|---|
| `provideNgxTinymce(config?)` | Sets baseURL, fileName, default editor config and delay; provideTinymce is an alias. |
| `<tinymce>` | Rich text form control with config, placeholder, inline, disabled, delay, ariaLabel and loading inputs. |
| `ready` | Output that emits the TinyMCE editor once it is initialized. |
| `TinymceConfig` | Provider config type: baseURL, fileName, config and delay. |
| `TINYMCE_CONFIG` | Injection token holding the provider config. |

**Example:**

```js
// app.config.ts
import { provideNgxTinymce } from '@wawjs/ngx-tinymce';

export const appConfig = {
	providers: [
		provideNgxTinymce({
			baseURL: '/assets/tinymce/',
			fileName: 'tinymce.min.js',
			config: { menubar: false },
		}),
	],
};

// article-editor.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TinymceComponent } from '@wawjs/ngx-tinymce';

@Component({
	selector: 'app-article-editor',
	imports: [FormsModule, TinymceComponent],
	template: `<tinymce [(ngModel)]="body" placeholder="Write the article" ariaLabel="Article" />`,
})
export class ArticleEditorComponent {
	body = '<p>Hello</p>';
}
```

**Install:**

```text
npm install @wawjs/ngx-tinymce
```

Requirements:

- Angular 22 or later with @angular/forms
- The TinyMCE files served by the app, by default from ./assets/tinymce/tinymce.min.js

### ngx-feedback

Feedback chats on every page of an Angular app: press a key combination and talk about the page you are on.

| | |
|---|---|
| npm | `@wawjs/ngx-feedback` |
| Status | v22.3.0 |
| Depends on | [`ngx-fabric`](#ngx-fabric) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-packages |
| Page | https://app.itkamianets.com/packages/ngx-feedback |

**Purpose.** People who use an app tell the team what a page should have, right on that page. A panel opens with Alt+Shift+F: tips about the page, sessions of the page and sessions about the whole app. Messages can carry files and a screenshot of a part of the page, edited in a small image editor. The chats live in Firestore of webart-work by default, or in the app’s own Firebase project.

**Usage.** Add provideNgxFeedback({ projectId }) to the providers and place <ngx-feedback /> once in the root component.

**Includes:**

- Published on npm from ngx-packages and running on every page of ngx-app.webart.work.

**Example:**

```js
import { provideNgxFeedback } from '@wawjs/ngx-feedback';

export const appConfig: ApplicationConfig = {
	providers: [provideRouter(routes), provideNgxFeedback({ projectId: 'YOUR_PROJECT_ID' })],
};
```

**Install:**

```text
npm install @wawjs/ngx-feedback
```

Requirements:

- Angular 22 or later
- firebase, installed by the app

### ngx-prime

An MIT-licensed Angular 22 UI library with about 90 components, continued from the last open PrimeNG v21 code and styled by css-prime.

| | |
|---|---|
| npm | `@wawjs/ngx-prime` |
| Status | v22.0.7 |
| Depends on | [`css-prime`](#css-prime) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-prime |
| Page | https://app.itkamianets.com/packages/ngx-prime |

**Purpose.** When PrimeNG stopped being MIT-licensed after v21, Web Art Work kept the v21.1.9 code and moved it to Angular 22 as ngx-prime. It gives Angular apps a full component set (tables, forms, overlays, menus, charts) without a license change later. Its versions follow Angular: ngx-prime 22 is for Angular 22. It is the larger alternative to ngx-ui.

**Usage.** Add provideNgxPrime with a theme preset to app.config.ts, then import each component from its own entry point, for example @wawjs/ngx-prime/button, into the standalone components that use it.

**Includes:**

- Published on npm as @wawjs/ngx-prime 22.0.6 for Angular 22.1.
- About 90 component entry points, from accordion and table to tree and toast.
- Inputs and outputs moved to input(), output() and model(); host listeners moved to host metadata.
- Eleven native-element directives added as the start of the v23 deprecation track.
- Some components use @angular/aria patterns (accordion, listbox, menu, selectbutton, tabs, toolbar).
- @wawjs/ngx-prime-mcp 22.0.6 gives coding agents the component reference.
- No App ITKP template uses it yet; ngx-default, ngx-bos and ngx-horeca use ngx-ui.

**API:**

| Member | What it does |
|---|---|
| `provideNgxPrime(config)` | Sets the theme, ripple, translations, z-index and input variant for the whole app. |
| `@wawjs/ngx-prime/<component>` | One entry point per component, for example button, table, dialog or select. |
| `MessageService` | Adds and clears toast messages from any part of the app. |
| `ConfirmationService` | Opens confirm dialogs and popups from code. |
| `DialogService` | Opens a component inside a dynamic dialog. |
| `pt and unstyled inputs` | Pass attributes to inner elements or drop the theme styles of a component. |

**Example:**

```js
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideNgxPrime } from '@wawjs/ngx-prime/config';
import { MessageService } from '@wawjs/ngx-prime/api';
import Aura from '@wawjs/css-prime-themes/aura';

export const appConfig: ApplicationConfig = {
	providers: [provideNgxPrime({ theme: { preset: Aura } }), MessageService]
};

// save.component.ts
import { Component, inject } from '@angular/core';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { ToastModule } from '@wawjs/ngx-prime/toast';

@Component({
	selector: 'app-save',
	imports: [ButtonModule, ToastModule],
	template: `<p-toast /><p-button label="Save" (onClick)="save()" />`
})
export class SaveComponent {
	private readonly messages = inject(MessageService);

	save(): void {
		this.messages.add({ severity: 'success', summary: 'Saved' });
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-prime
```

Requirements:

- Angular 22.1 (core, common, forms, router, platform-browser)
- @angular/cdk and @angular/aria 22.1
- RxJS 7
- A theme preset from @wawjs/css-prime-themes

### ngx-default

The support package of the ngx-default site template: SEO helpers for route meta, canonical URLs and title suffixes.

| | |
|---|---|
| npm | `@wawjs/ngx-default` |
| Status | v22.0.5 |
| Depends on | [`ngx-core`](#ngx-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-default |
| Page | https://app.itkamianets.com/packages/ngx-default |

**Purpose.** The ngx-default template is a prerendered business site. Code that every site built from it needs, but that is not page design, lives in this package so sites can update it with npm. Today that is SEO: building route meta from a company profile with per-page overrides, and keeping the canonical link and URL tags in sync with the router. Pages, content and styles stay in the app.

**Usage.** Add provideNgxDefaultSeo({ siteUrl }) to the providers, build each route's data.meta with buildRouteMeta(profile, path), and call CanonicalService.initialize() once from the root component.

**Includes:**

- Published on npm as @wawjs/ngx-default 22.0.5; the source lives in projects/ngx-default of the template repository.
- Used by the ngx-default template in app.config.ts, app.routes.ts, the root component and its company SEO service.
- Ships AI guidance for agents (architecture, SEO, content pages and decision records) with the package.

**API:**

| Member | What it does |
|---|---|
| `provideNgxDefaultSeo({ siteUrl })` | Sets the site origin used for canonical and absolute URLs. |
| `CanonicalService.initialize()` | Starts keeping the canonical link in sync with the current route. |
| `buildRouteMeta(profile, path)` | Returns the route data.meta for a path from the profile defaults and page overrides. |
| `buildCanonicalUrl(siteUrl, url)` | Joins the site origin and a route URL into a canonical URL. |
| `buildAbsoluteUrl(siteUrl, value)` | Turns a relative path, such as an image, into an absolute URL. |
| `DefaultSeoProfile` | Profile shape: name, siteUrl, defaultSeo and pageSeo. |

**Example:**

```js
import { Routes } from '@angular/router';
import { buildRouteMeta, DefaultSeoProfile, provideNgxDefaultSeo } from '@wawjs/ngx-default';

const profile: DefaultSeoProfile = {
	name: 'My Company',
	siteUrl: 'https://example.com',
	defaultSeo: { title: 'My Company', description: 'What we do', image: '/assets/og.png', robots: 'index, follow' },
	pageSeo: { '/contacts': { title: 'Contacts' } },
};

export const routes: Routes = [
	{
		path: 'contacts',
		loadComponent: () => import('./pages/contacts/contacts.component').then((m) => m.ContactsComponent),
		data: { meta: buildRouteMeta(profile, '/contacts') },
	},
];

export const seoProviders = [provideNgxDefaultSeo({ siteUrl: profile.siteUrl })];
```

**Install:**

```text
npm install @wawjs/ngx-default
```

Requirements:

- Angular 22 with @angular/router and @angular/platform-browser
- @wawjs/ngx-core 22.0.9 or later, for MetaService and route meta

### ngx-bos

The support package of the ngx-bos business app template: config, users and roles, guards, file uploads, form field components and admin pages for CRM apps.

| | |
|---|---|
| npm | `@wawjs/ngx-bos` |
| Status | v22.0.7 |
| Depends on | [`ngx-core`](#ngx-core), [`ngx-crud`](#ngx-crud), [`ngx-ace`](#ngx-ace), [`ngx-fabric`](#ngx-fabric), [`ngx-form`](#ngx-form), [`ngx-http`](#ngx-http), [`ngx-tinymce`](#ngx-tinymce), [`ngx-translate`](#ngx-translate), [`ngx-ui`](#ngx-ui) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-bos |
| Page | https://app.itkamianets.com/packages/ngx-bos |

**Purpose.** ngx-bos is a browser-only CRM and business operating system template. The parts every BOS app repeats live in this package: the signed-in user and roles, route guards, user and client admin pages, a file library with crop, the form schema pages and the field components (Input, Select, File, Button, Ace, Tinymce) that ngx-form renders. Each business app keeps its own routes, dashboards, entities and branding.

**Usage.** Add ngxBosProvide({ appId, url, roles, userForm }) to the providers, protect routes with authenticatedGuard, guestGuard and adminsGuard, and mount filesRoutes, formsRoutes and the users and clients routes in the app's route table.

**Includes:**

- Published on npm as @wawjs/ngx-bos 22.0.7; the source lives in projects/ngx-bos of the template repository.
- Used by the ngx-bos template for config, the user service, form components and admin pages.
- UserService extends CrudService and handles the current user, roles, profile updates, password change and logout.
- The file field crops images with ngx-fabric before upload.

**API:**

| Member | What it does |
|---|---|
| `ngxBosProvide(config?)` | Registers the BOS config; unset fields fall back to DEFAULT_NGX_BOS_CONFIG. provideNgxBos is an alias. |
| `UserService` | Current user signal, users list, role(), hasAnyRole(), updateMe(), changePassword() and logout(). |
| `authenticatedGuard, guestGuard, adminsGuard` | Functional route guards for signed-in users, guests and admins. |
| `filesRoutes, formsRoutes` | Ready route arrays for the file library and the form schema admin. |
| `FORM_COMPONENTS, FORM_TEMPLATE_COMPONENTS` | Names and components of the built-in ngx-form field types. |
| `NGX_BOS_CONFIG` | Injection token with the resolved BOS config. |

**Example:**

```js
import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { adminsGuard, authenticatedGuard, filesRoutes, formsRoutes, ngxBosProvide } from '@wawjs/ngx-bos';

const routes: Routes = [
	{ path: 'files', canActivate: [authenticatedGuard], children: filesRoutes },
	{ path: 'forms', canActivate: [adminsGuard], children: formsRoutes },
];

export const appConfig: ApplicationConfig = {
	providers: [
		provideRouter(routes),
		ngxBosProvide({
			appId: 'my-crm',
			url: 'https://api.example.com',
			roles: ['manager', 'operator'],
		}),
	],
};
```

**Install:**

```text
npm install @wawjs/ngx-bos
```

Requirements:

- Angular 22 with @angular/cdk, @angular/forms and @angular/router
- The @wawjs/ngx-* packages listed in its peer dependencies, and libphonenumber-js
- An API ITKP back end with user, file and form endpoints

### ngx-horeca

The support package of the ngx-horeca site template: typed content services for menus, dishes, events, rooms, offers and other hospitality data.

| | |
|---|---|
| npm | `@wawjs/ngx-horeca` |
| Status | v22.0.4 |
| Depends on | [`ngx-translate`](#ngx-translate) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/ngx-horeca |
| Page | https://app.itkamianets.com/packages/ngx-horeca |

**Purpose.** ngx-horeca is a prerendered site template for restaurants, cafes, hotels, venues and spas. This package holds the content model those sites share: interfaces and signal services for articles, discounts, dishes and dish categories, events, exhibits, jobs, products, staff profiles, questions, quests, reviews, rooms and rules. Each service takes fallback data from the app, can load extra translations in the browser, and exposes its items as signals. Pages and design stay in the app.

**Usage.** At startup, seed each service with the app's local data, for example DishService.setFallbackDishes(dishes). Pages then read signals such as dishService.dishes() and use the dish utilities to build menu sections.

**Includes:**

- Published on npm as @wawjs/ngx-horeca 22.0.4; the source lives in projects/ngx-horeca of the template repository.
- Used across the ngx-horeca template: about 30 files import it, and its content service seeds all fourteen services at startup.
- Favorite dishes are stored in localStorage only in the browser and hydrated after the first render, so prerendered markup matches.

**API:**

| Member | What it does |
|---|---|
| `DishService` | dishes and favoriteDishes signals, setFallbackDishes(), resolveDishes(), toggleDishFavorite() and loadTranslations(). |
| `DishCategoryService` | Category tree signals for menu navigation, seeded with setFallbackCategories(). |
| `toDishSections(categories, dishes, flatCategories)` | Groups dishes into menu sections by category. |
| `filterDishesByMenuPage(dishes, page)` | Filters dishes for a menu page such as favorites, seasonal or daily menu. |
| `EventService, RoomService, ReviewService` | Signal services for events, rooms and reviews, each with a setFallback method. |
| `buildSlug(source, prefix, index)` | Builds a slug from a name, with a prefix and index fallback. |

**Example:**

```js
import { Component, inject } from '@angular/core';
import { DishService, type Dish } from '@wawjs/ngx-horeca';

const dishes: Dish[] = [];

@Component({
	selector: 'app-menu',
	template: `
		@for (dish of dishService.dishes(); track dish.slug) {
			<button type="button" (click)="dishService.toggleDishFavorite(dish.slug)">{{ dish.name }}</button>
		}
	`,
})
export class MenuComponent {
	readonly dishService = inject(DishService);

	constructor() {
		this.dishService.setFallbackDishes(dishes);
		this.dishService.loadTranslations();
	}
}
```

**Install:**

```text
npm install @wawjs/ngx-horeca
```

Requirements:

- Angular 22
- @wawjs/ngx-translate 22.0.9 or later, for per-feature translations

## React

React libraries (@wawjs/react-*).

### react-core

The base of every React app in the family: SSR-safe storage, page meta and JSON-LD, OS detection, an event emitter, light and dark mode and the startup screen.

| | |
|---|---|
| npm | `@wawjs/react-core` |
| Status | v19.0.0 |
| Depends on | nothing |
| Used by | [`react-translate`](#react-translate), [`react-default`](#react-default) |
| Repository | https://github.com/WebArtWork/react-packages |
| Page | https://app.itkamianets.com/packages/react-core |

**Purpose.** react-core is the React counterpart of ngx-core. Every helper is safe during pre-rendering and hydration: storage returns its fallback on the server and when the browser blocks it, page meta is rendered by React 19 into the head of the static HTML, and values that only the browser knows (the OS, the saved theme) appear after hydration, so the first render always matches the pre-rendered page.

**Usage.** Wrap the app in MetaProvider with the site defaults, render PageMeta and JsonLd on each page, read and save values through store, and add themeModeScript() and startupScript() to index.html.

**Includes:**

- Published on npm as @wawjs/react-core 19.0.0 from the react-packages monorepo.
- Used by react-default, react-translate and the demo site react-app.webart.work.
- Vitest specs cover storage, meta, OS detection, the emitter and the theme.

**API:**

| Member | What it does |
|---|---|
| `store, createStore({ prefix })` | Key-value storage over localStorage, safe on the server. |
| `<MetaProvider value>` | Site defaults for every PageMeta: site URL, title suffix, image, robots. |
| `<PageMeta title description canonical />` | The meta tags of one page. |
| `<JsonLd data />` | A schema.org JSON-LD block. |
| `useHydrated(), useOs(), useThemeMode()` | Hooks for values that only the browser knows. |
| `useEmitter(name, handler)` | Listens to an app event while the component is mounted. |

**Example:**

```js
import { JsonLd, MetaProvider, PageMeta } from '@wawjs/react-core';

export function AboutPage() {
	return (
		<MetaProvider value={{ siteUrl: 'https://acme.example', titleSuffix: ' | Acme' }}>
			<PageMeta title="About us" description="Who we are" canonical="/about" />
			<JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Acme' }} />
			<h1>About us</h1>
		</MetaProvider>
	);
}
```

**Install:**

```text
npm install @wawjs/react-core
```

Requirements:

- React 19 and react-dom
- Node.js 24 and npm 11 or later

### react-translate

Translations for React apps and pre-rendered sites, with the English text as the key and the saved language applied after hydration.

| | |
|---|---|
| npm | `@wawjs/react-translate` |
| Status | v19.0.0 |
| Depends on | [`react-core`](#react-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/react-packages |
| Page | https://app.itkamianets.com/packages/react-translate |

**Purpose.** react-translate is the React counterpart of ngx-translate. Each language is a JSON object map keyed by the English text, the first render uses the default language so hydration matches the pre-rendered HTML, and the visitor’s saved language is applied right after, while the startup screen covers the page.

**Usage.** Wrap the app in TranslateProvider with the languages, the default language and the bundled dictionaries, then call t() from useTranslate() or wrap text in <T>.

**Includes:**

- Published on npm as @wawjs/react-translate 19.0.0 from the react-packages monorepo.
- Used by react-default and react-app.webart.work.

**API:**

| Member | What it does |
|---|---|
| `<TranslateProvider config>` | Languages, the default language, bundled dictionaries and an optional loader. |
| `useTranslate()` | t, language, languages, setLanguage and ready. |
| `<T>Save</T>` | Translates its text. |

**Example:**

```js
import { T, useTranslate } from '@wawjs/react-translate';

export function SaveButton() {
	const { t } = useTranslate();

	return (
		<button aria-label={t('Save the form')}>
			<T>Save</T>
		</button>
	);
}
```

**Install:**

```text
npm install @wawjs/react-translate
```

Requirements:

- React 19 and react-dom

### react-default

The package of the React site constructor: SEO helpers, the schema.org block of a business and the pre-render step that writes every page, the sitemap, robots.txt and llms.txt.

| | |
|---|---|
| npm | `@wawjs/react-default` |
| Status | v19.0.0 |
| Depends on | [`react-core`](#react-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/react-default |
| Page | https://app.itkamianets.com/packages/react-default |

**Purpose.** react-default holds what every site made from the React constructor shares, so a fix reaches all of them through npm: the meta of each route from the company profile, the organization JSON-LD, and a pre-render step for React Router apps built with Vite. It also ships the guides that coding agents read before they change a site.

**Usage.** Pass buildRouteMeta(profile, path) to PageMeta on each page and buildOrganizationJsonLd() to JsonLd once; run prerenderSite() from @wawjs/react-default/prerender after the client and server builds.

**Includes:**

- Published on npm as @wawjs/react-default 19.0.0; the constructor and the package share one version.
- Runs the 10 organization sites on react.<site>.

**API:**

| Member | What it does |
|---|---|
| `buildRouteMeta(profile, path)` | The page meta of a route: its override, the defaults on the home page, the canonical path. |
| `buildOrganizationJsonLd(info)` | The schema.org object of a business. |
| `prerenderSite(options)` | Writes the static site after the Vite builds. |

**Example:**

```js
import { PageMeta } from '@wawjs/react-core';
import { buildRouteMeta } from '@wawjs/react-default';

export function AboutPage({ profile }) {
	return <PageMeta {...buildRouteMeta(profile, '/about')} />;
}
```

**Install:**

```text
npm install @wawjs/react-default
```

Requirements:

- React 19, React Router 8 and Vite

### react-prime

An MIT-licensed React UI library with about 90 components, continued from the last open PrimeReact 10.9.9 code.

| | |
|---|---|
| npm | `@wawjs/react-prime` |
| Status | v1.0.2 |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/react-prime |
| Page | https://app.itkamianets.com/packages/react-prime |

**Purpose.** react-prime keeps the MIT-licensed PrimeReact 10.9.9 code alive after upstream changed direction. It is the UI library the App ITKP rules name for React apps. Unlike ngx-prime and vue-prime, it still uses the PrimeReact 10 CSS themes, not css-prime.

**Usage.** Import a theme CSS file once, wrap the app in PrimeReactProvider, then import each component from its own path, for example @wawjs/react-prime/button.

**Includes:**

- Published on npm as @wawjs/react-prime 1.0.2.
- Version 19.0.0 (React 19 only, versions follow the React major, releases from pull requests) is in a pull request; the owner merges and releases it.
- react-default and react-app.webart.work use its unstyled Menu with Tailwind pass-through.
- Unlike ngx-prime and vue-prime, it still uses the PrimeReact 10 CSS themes, not css-prime.

**API:**

| Member | What it does |
|---|---|
| `PrimeReactProvider` | Wraps the app and sets ripple, locale, z-index, unstyled mode and pass-through options. |
| `PrimeReactContext` | Reads or changes those options from a component. |
| `@wawjs/react-prime/<component>` | One entry point per component, for example button, datatable, dialog or toast. |
| `Toast ref .show()` | Shows one or more toast messages through a ref to the Toast component. |
| `confirmDialog(options)` | Opens a confirm dialog from code. |
| `@wawjs/react-prime/resources/themes/<theme>/theme.css` | The CSS theme files, for example lara-light-cyan. |

**Example:**

```js
import { useRef } from 'react';
import { PrimeReactProvider } from '@wawjs/react-prime/api';
import { Button } from '@wawjs/react-prime/button';
import { Toast } from '@wawjs/react-prime/toast';
import '@wawjs/react-prime/resources/themes/lara-light-cyan/theme.css';

export function App() {
	const toast = useRef<Toast>(null);

	return (
		<PrimeReactProvider>
			<Toast ref={toast} />
			<Button
				label="Save"
				onClick={() => toast.current?.show({ severity: 'success', summary: 'Saved' })}
			/>
		</PrimeReactProvider>
	);
}
```

**Install:**

```text
npm install @wawjs/react-prime
```

Requirements:

- React 17, 18 or 19 and react-dom (19.0.0 needs React 19)
- react-transition-group (installed with it)

## Vue

Vue libraries (@wawjs/vue-*).

### vue-core

The base of every Vue app in the family: SSR-safe storage, page meta and JSON-LD through @unhead/vue, OS detection, an event emitter, light and dark mode and the startup screen.

| | |
|---|---|
| npm | `@wawjs/vue-core` |
| Status | v3.0.0 |
| Depends on | nothing |
| Used by | [`vue-translate`](#vue-translate), [`vue-default`](#vue-default) |
| Repository | https://github.com/WebArtWork/vue-packages |
| Page | https://app.itkamianets.com/packages/vue-core |

**Purpose.** vue-core is the Vue counterpart of ngx-core, written as composables. Page meta goes through @unhead/vue, so vite-ssg writes it into the pre-rendered HTML, and every helper renders the same on the server and in the first browser render: values that only the browser knows appear once the app is mounted.

**Usage.** Call provideMetaDefaults() once in the root component, usePageMeta() and useJsonLd() on each page with a getter that follows the language, and add themeModeScript() and startupScript() to index.html.

**Includes:**

- Published on npm as @wawjs/vue-core 3.0.0 from the vue-packages monorepo.
- Used by vue-default, vue-translate and the demo site vue-app.webart.work.
- Vitest specs render pages on the server and check the head tags.

**API:**

| Member | What it does |
|---|---|
| `provideMetaDefaults(defaults)` | Site defaults for every page: site URL, title suffix, image, robots. |
| `usePageMeta(page)` | The meta tags of one page. |
| `useJsonLd(data, id)` | A schema.org JSON-LD block. |
| `store, createStore({ prefix })` | Key-value storage over localStorage, safe on the server. |
| `useHydrated(), useOs(), useThemeMode()` | Composables for values that only the browser knows. |

**Example:**

```js
<script setup lang="ts">
import { useJsonLd, usePageMeta } from '@wawjs/vue-core';

usePageMeta({ title: 'About us', description: 'Who we are', canonical: '/about' });
useJsonLd({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Acme' });
</script>

<template>
	<h1>About us</h1>
</template>
```

**Install:**

```text
npm install @wawjs/vue-core
```

Requirements:

- Vue 3.5 or later and @unhead/vue 3
- Node.js 24 and npm 11 or later

### vue-translate

Translations for Vue apps and pre-rendered sites, with the English text as the key and the saved language applied after hydration.

| | |
|---|---|
| npm | `@wawjs/vue-translate` |
| Status | v3.0.0 |
| Depends on | [`vue-core`](#vue-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/vue-packages |
| Page | https://app.itkamianets.com/packages/vue-translate |

**Purpose.** vue-translate is the Vue counterpart of ngx-translate, installed as a Vue plugin. The first render uses the default language, so hydration matches the pre-rendered HTML; the visitor’s saved language is applied once the app is mounted, and html lang follows the language.

**Usage.** Install translatePlugin(config) with the languages, the default language and the bundled dictionaries, then call t() from useTranslate() or use the <T text> component.

**Includes:**

- Published on npm as @wawjs/vue-translate 3.0.0 from the vue-packages monorepo.
- Used by vue-default and vue-app.webart.work.

**API:**

| Member | What it does |
|---|---|
| `translatePlugin(config)` | Languages, the default language, bundled dictionaries and an optional loader. |
| `useTranslate()` | t, language, languages, setLanguage and ready. |
| `<T text="Save" />` | Translates its text. |

**Example:**

```js
<script setup lang="ts">
import { T, useTranslate } from '@wawjs/vue-translate';

const { t } = useTranslate();
</script>

<template>
	<button type="button" :aria-label="t('Save the form')"><T text="Save" /></button>
</template>
```

**Install:**

```text
npm install @wawjs/vue-translate
```

Requirements:

- Vue 3.5 or later

### vue-default

The package of the Vue site constructor: SEO helpers, the schema.org block of a business and the vite-ssg options that write every page, 404.html, the sitemap, robots.txt and llms.txt.

| | |
|---|---|
| npm | `@wawjs/vue-default` |
| Status | v3.0.0 |
| Depends on | [`vue-core`](#vue-core) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/vue-default |
| Page | https://app.itkamianets.com/packages/vue-default |

**Purpose.** vue-default holds what every site made from the Vue constructor shares, so a fix reaches all of them through npm: the meta of each route from the company profile, the organization JSON-LD, and defaultSsgOptions() for vite-ssg, which sets html lang to the default language and writes the files search engines and language models read. It also ships the guides for coding agents.

**Usage.** Call usePageMeta(() => buildRouteMeta(profile, path)) on each page and useJsonLd() with buildOrganizationJsonLd() once; spread defaultSsgOptions(site) from @wawjs/vue-default/ssg into ssgOptions in vite.config.ts.

**Includes:**

- Published on npm as @wawjs/vue-default 3.0.0; the constructor and the package share one version.
- Runs the 10 organization sites on vue.<site>.

**API:**

| Member | What it does |
|---|---|
| `buildRouteMeta(profile, path)` | The page meta of a route: its override, the defaults on the home page, the canonical path. |
| `buildOrganizationJsonLd(info)` | The schema.org object of a business. |
| `defaultSsgOptions(site, options)` | The vite-ssg options of a pre-rendered site. |

**Example:**

```js
// vite.config.ts
import { defaultSsgOptions } from '@wawjs/vue-default/ssg';

export default defineConfig({
	ssgOptions: defaultSsgOptions({
		url: 'https://acme.example',
		name: 'Acme',
		description: 'We build sites.',
		language: 'ua',
		htmlLang: 'uk',
	}),
});
```

**Install:**

```text
npm install @wawjs/vue-default
```

Requirements:

- Vue 3.5 or later, Vue Router and vite-ssg

### vue-prime

An MIT-licensed Vue 3 UI library with 80+ components, continued from the last open PrimeVue 4.5.5 code and styled by css-prime.

| | |
|---|---|
| npm | `@wawjs/vue-prime` |
| Status | v4.5.5 |
| Depends on | [`css-prime`](#css-prime) |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/vue-prime |
| Page | https://app.itkamianets.com/packages/vue-prime |

**Purpose.** vue-prime keeps the MIT-licensed PrimeVue 4.5.5 code alive after upstream changed direction. It is the UI library the App ITKP rules name for Vue apps. It shares css-prime with ngx-prime, so Angular and Vue apps can use the same theme presets.

**Usage.** Install the plugin from @wawjs/vue-prime/config with a theme preset, then import each component from its own path, for example @wawjs/vue-prime/button.

**Includes:**

- Published on npm as @wawjs/vue-prime 4.5.5, the version number of the PrimeVue code it continues.
- Version 3.0.0 of all 8 packages (versions follow the Vue major, releases from pull requests) is in a pull request; after the release 4.5.5 is deprecated.
- vue-default and vue-app.webart.work use it with css-prime themes and pre-rendered theme styles.

**API:**

| Member | What it does |
|---|---|
| `PrimeVue plugin (@wawjs/vue-prime/config)` | app.use(PrimeVue, { theme: { preset } }) sets the theme and global options. |
| `@wawjs/vue-prime/<component>` | One entry point per component, for example button, datatable, dialog or toast. |
| `ToastService and useToast()` | Register the service once, then add toast messages from any component. |
| `ConfirmationService and useConfirm()` | Register the service once, then open confirm dialogs from code. |
| `DialogService and useDialog()` | Opens a component inside a dynamic dialog. |
| `pt and unstyled` | Pass attributes to inner elements or drop the theme styles. |

**Example:**

```js
// main.ts
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
import ToastService from '@wawjs/vue-prime/toastservice';
import Aura from '@wawjs/css-prime-themes/aura';
import App from './app.vue';

const app = createApp(App);
app.use(PrimeVue, { theme: { preset: Aura } });
app.use(ToastService);
app.mount('#app');

// save-button.vue (script setup)
import Button from '@wawjs/vue-prime/button';
import { useToast } from '@wawjs/vue-prime/usetoast';

const toast = useToast();
const save = () => toast.add({ severity: 'success', summary: 'Saved', life: 3000 });
```

**Install:**

```text
npm install @wawjs/vue-prime
```

Requirements:

- Vue 3.5 or later
- A theme preset from @wawjs/css-prime-themes

## Capacitor

Capacitor plugins (@wawjs/capacitor-*) for Android, iOS, the web and Electron, used from any framework.

### capacitor-sqlite

SQLite for Capacitor apps on Android, iOS, the web and Electron, with one API on every platform.

| | |
|---|---|
| npm | `@wawjs/capacitor-sqlite` |
| Status | v9.0.0 |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/capacitor-plugins |
| Page | https://app.itkamianets.com/packages/capacitor-sqlite |

**Purpose.** Apps that keep structured data on the device need queries, indexes and transactions, not key-value storage. The plugin uses bundled SQLite on Android, SQLCipher on iOS, the official SQLite WebAssembly build with OPFS on the web and node:sqlite in Electron. Migrations, transactions and value conversion are written once in TypeScript, so every platform behaves the same.

**Usage.** Open a database with Sqlite.open({ name, migrations }), then run queries and transactions on it. Migrations run in order by version.

**Includes:**

- Published on npm, built in the capacitor-plugins monorepo and shown in capacitor-app.

**Example:**

```js
import { Sqlite } from '@wawjs/capacitor-sqlite';

const db = await Sqlite.open({
  name: 'app.db',
  migrations: [{ version: 1, statements: ['CREATE TABLE notes (id INTEGER PRIMARY KEY, title TEXT NOT NULL)'] }],
});
```

**Install:**

```text
npm install @wawjs/capacitor-sqlite
```

Requirements:

- Capacitor 9
- Android 8.0 (API 26) or later, iOS 16 or later
- Electron through @capawesome/capacitor-electron with Node.js 24

### capacitor-msauth

Microsoft sign-in (MSAL) for Capacitor apps on Android, iOS, the web and Electron.

| | |
|---|---|
| npm | `@wawjs/capacitor-msauth` |
| Status | v9.0.0 |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/capacitor-msauth |
| Page | https://app.itkamianets.com/packages/capacitor-msauth |

**Purpose.** Signs users in with Microsoft Entra ID, Azure AD B2C or Entra External ID and returns access tokens for Microsoft Graph and Entra-protected APIs. On phones it uses the native MSAL, which keeps tokens in the Keychain or Keystore, supports Conditional Access and single sign-on through Authenticator. A fork of the recognizegroup plugin, maintained by Web Art Work.

**Usage.** Call MsAuth.login({ clientId, tenant, scopes }) to get an access token, and logout or logoutAll to sign out. The same calls work on every platform.

**Includes:**

- Published on npm from its own repository, a fork that keeps its upstream history and license.

**Example:**

```js
import { MsAuth } from '@wawjs/capacitor-msauth';

const result = await MsAuth.login({
  clientId: '<client id>',
  tenant: 'common',
  scopes: ['User.Read'],
});
```

**Install:**

```text
npm install @wawjs/capacitor-msauth
```

Requirements:

- Capacitor 9
- An app registration in Microsoft Entra ID

### capacitor-google-maps

Google Maps for Capacitor apps on Android, iOS, the web and Electron, built for many custom markers.

| | |
|---|---|
| npm | `@wawjs/capacitor-google-maps` |
| Status | in progress |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/capacitor-plugins |
| Page | https://app.itkamianets.com/packages/capacitor-google-maps |

**Purpose.** Shows stores, deliveries, properties or events on a map. On phones the native Google Maps SDK draws under the WebView where the map element is, so it pans at native speed while the page around it stays HTML. Icons, SVG included, are rendered once natively and shared by all markers. The web and Electron use the Maps JavaScript API.

**Usage.** Create a map on an element, add markers with icons and listen to their clicks; the plugin keeps the native map in place as the page scrolls.

**Includes:**

- Built in capacitor-plugins; its first version waits for the owner to publish it on npm.

**Install:**

```text
npm install @wawjs/capacitor-google-maps
```

Requirements:

- Capacitor 9
- Google Maps API keys for Android, iOS and the web

### capacitor-llm

Language models for Capacitor apps: on the device when it has a model, on a server when it does not.

| | |
|---|---|
| npm | `@wawjs/capacitor-llm` |
| Status | in progress |
| Depends on | nothing |
| Used by | nothing in the framework |
| Repository | https://github.com/WebArtWork/capacitor-plugins |
| Page | https://app.itkamianets.com/packages/capacitor-llm |

**Purpose.** One chat API for summaries, rewriting and other text generation. It uses Gemini Nano on Android, Apple Foundation Models on iOS, the browser model on the web and Ollama in Electron, and falls back to any OpenAI-compatible server. Chats can be streamed and cancelled the same way on every platform.

**Usage.** Configure an optional server, check availability, download the device model if needed, then create a chat and send messages, whole or streamed.

**Includes:**

- Built in capacitor-plugins; its first version waits for the owner to publish it on npm.

**Install:**

```text
npm install @wawjs/capacitor-llm
```

Requirements:

- Capacitor 9
- A device with an on-device model, or an OpenAI-compatible server
