// Writes src/assets/packages.md, served at https://app.itkamianets.com/packages.md: every package of
// the framework in one Markdown file, for developers and AI agents choosing packages for a new site or app.
// Generated from the same catalog as the website (src/data/catalog), so the two never disagree.
// Runs before every build; edit the catalog, not the output.
//
// Usage: node tools/catalog/generate-packages-md.mjs

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const readJson = async (file) => JSON.parse(await readFile(path.join(rootDir, file), 'utf8'));

const packages = await readJson('src/data/catalog/packages.json');
const constructors = await readJson('src/data/catalog/constructors.json');
const apps = await readJson('src/data/catalog/apps.json');
const company = await readJson('src/data/company/company.json');

const siteUrl = (company.siteUrl || 'https://app.itkamianets.com').replace(/\/$/, '');
const orgUrl = 'https://github.com/WebArtWork';
const repoUrl = (repo) => (repo.startsWith('https://') ? repo : `${orgUrl}/${repo}`);

const STATUS = { planned: 'planned', 'in-progress': 'in progress', released: 'released' };

const GROUPS = [
	{ name: 'Styles', text: 'Design tokens, themes and CSS shared by the Angular, React and Vue UI libraries.' },
	{ name: 'Angular', text: 'Angular libraries (@wawjs/ngx-*): core, HTTP, translations, data, UI and template support.' },
	{ name: 'React', text: 'React libraries (@wawjs/react-*).' },
	{ name: 'Vue', text: 'Vue libraries (@wawjs/vue-*).' },
	{ name: 'Capacitor', text: 'Capacitor plugins (@wawjs/capacitor-*) for Android, iOS, the web and Electron, used from any framework.' },
];

const usedBy = (slug) =>
	packages.filter((item) => item.dependencies.includes(slug)).map((item) => item.slug);
const anchor = (slug) => `#${slug.replace(/[^a-z0-9-]/g, '')}`;
const link = (slug) => `[\`${slug}\`](${anchor(slug)})`;
const list = (items) => items.map((item) => `- ${item}`).join('\n');
const FENCE = '```';

/** The package's main public members as a table; pipes in member names are escaped for Markdown. */
const apiTable = (item) =>
	item.api.length
		? [
				'',
				item.status === 'planned' ? '**API (planned names):**' : '**API:**',
				'',
				'| Member | What it does |',
				'|---|---|',
				...item.api.map(
					(entry) => `| \`${entry.name.replace(/\|/g, '\\|')}\` | ${entry.text} |`,
				),
				'',
			].join('\n')
		: '';

const exampleBlock = (item) =>
	item.example
		? [
				'',
				'**Example:**',
				'',
				`${FENCE}${item.example.trim().startsWith('{') ? 'json' : 'js'}`,
				item.example,
				FENCE,
				'',
			].join('\n')
		: '';

const installBlock = (item) =>
	item.packageId ? [FENCE + 'text', `npm install ${item.packageId}`, FENCE].join('\n') : item.install;

const packageSection = (item) => {
	const users = usedBy(item.slug);
	const includes = item.current.length
		? `**Includes:**\n\n${list(item.current)}`
		: `**Will include:**\n\n${list(item.features)}`;

	return `### ${item.slug}

${item.summary}

| | |
|---|---|
| npm | ${item.packageId ? `\`${item.packageId}\`` : 'not on npm'} |
| Status | ${item.version ? `v${item.version}` : STATUS[item.status]} |
| Depends on | ${item.dependencies.length ? item.dependencies.map(link).join(', ') : 'nothing'} |
| Used by | ${users.length ? users.map(link).join(', ') : 'nothing in the framework'} |
| Repository | ${repoUrl(item.repo)} |
| Page | ${siteUrl}/packages/${item.slug} |

**Purpose.** ${item.purpose}

**Usage.** ${item.usage}

${includes}
${apiTable(item)}${exampleBlock(item)}
**Install:**

${installBlock(item)}
${item.requirements.length ? `\nRequirements:\n\n${list(item.requirements)}\n` : ''}`;
};

const constructorSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Framework | ${item.kind} |
| Kind | ${item.target}: ${item.tagline} |
| Platforms | ${item.platforms.join(', ')} |
| Status | ${STATUS[item.status]} |
| Built with it | ${item.examples.join(', ') || '-'} |
| Starts with | ${item.packages.map(link).join(', ') || '-'} |
| Adds when needed | ${item.optional.map(link).join(', ') || '-'} |
| Your project | ${item.generated.map((name) => `\`${name}\``).join(', ')} |
| Starter repository | ${repoUrl(item.repo)} |
| Page | ${siteUrl}/constructors/${item.slug} |
`;

const appSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Status | ${STATUS[item.status]} |
| Address | ${item.url || '-'} |
| Repository | ${repoUrl(item.repo)} |
| Constructor | ${constructors.find((c) => c.slug === item.constructorSlug)?.name ?? item.constructorSlug} |
| Framework packages | ${item.packages.map(link).join(', ') || '-'} |
| Platforms | ${item.platforms.join(', ')} |
| Page | ${siteUrl}/apps/${item.slug} |
`;

const markdown = `# IT Kamianets App Framework: packages

Every package of the IT Kamianets App Framework (also called App ITKP): what it does, what it depends on, and how to install it. Use this file to choose packages for a new site or app in Angular, React or Vue.

- Website: ${siteUrl}
- Source: ${orgUrl}
- This file: ${siteUrl}/packages.md (generated from the website catalog on every build)

${packages.length} packages: ${GROUPS.map((group) => `${packages.filter((item) => item.group === group.name).length} ${group.name}`).join(', ')}. ${constructors.length} constructors, ${apps.length} app${apps.length === 1 ? '' : 's'}.

## How the framework is built

${FENCE}text
styles         css-prime                      design tokens and themes for every UI library
packages       @wawjs/ngx-*, react-*, vue-*   core, HTTP, translations, data and UI per framework
constructors   ngx-default, ngx-bos, ...      starter repositories per framework and kind (site, app)
your project   src/app/                       pages, layouts, features and shared UI
native shells  Capacitor, Electron            Android, iOS and desktop from the same web build
${FENCE}

Every project uses the same folders (pages, layouts, feature, shared, data, i18n) in Angular, React and Vue. Code that two projects need goes into a \`@wawjs\` package instead of being copied.

## Using packages

**Start a project from a constructor.** Clone its starter repository under your project's name and follow its AGENTS.md.

**Add a package.** \`npm install @wawjs/<name>\`, then read its AI.md in node_modules before using it. Node.js 24 LTS.

**Change a framework package through a pull request** on its repository. Full flow: ${siteUrl}/docs/build-an-app

## Packages at a glance

${GROUPS.map(
	(group) => `### ${group.name}

${group.text}

| Package | What it does | Depends on |
|---|---|---|
${packages
	.filter((item) => item.group === group.name)
	.map(
		(item) =>
			`| ${link(item.slug)} | ${item.summary} | ${item.dependencies.length ? item.dependencies.map((slug) => `\`${slug}\``).join(', ') : '-'} |`,
	)
	.join('\n')}`,
).join('\n\n')}

## Constructors

A constructor is a starter repository for one framework and one kind of project: a prerendered site or a browser app that can ship to Android, iOS and desktop.

${constructors.map(constructorSection).join('\n')}
## Apps

Sites and apps built on the framework. Their own pages and features live outside this catalog.

${apps.map(appSection).join('\n')}
${GROUPS.map(
	(group) => `## ${group.name}

${group.text}

${packages
	.filter((item) => item.group === group.name)
	.map(packageSection)
	.join('\n')}`,
).join('\n')}`;

await writeFile(path.join(rootDir, 'src/assets/packages.md'), markdown.replace(/\n{3,}/g, '\n\n'));
console.log(
	`packages.md: ${packages.length} packages, ${constructors.length} constructors, ${apps.length} apps`,
);
