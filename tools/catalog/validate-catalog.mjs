// Checks the catalog before every build: unique slugs, framework names, npm names, no dependency
// cycles, no broken links between packages, constructors, apps and docs, and no em dash on the site.
//
// Usage: node tools/catalog/validate-catalog.mjs

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const json = async (file) => JSON.parse(await readFile(file, 'utf8'));
const packages = await json(path.join(root, 'src/data/catalog/packages.json'));
const constructors = await json(path.join(root, 'src/data/catalog/constructors.json'));
const apps = await json(path.join(root, 'src/data/catalog/apps.json'));
const docs = await json(path.join(root, 'src/data/docs/docs.json'));
const STATUSES = ['planned', 'in-progress', 'released'];
const GROUPS = ['Styles', 'Angular', 'React', 'Vue', 'Capacitor'];
const PREFIX = { Styles: 'css', Angular: 'ngx', React: 'react', Vue: 'vue', Capacitor: 'capacitor' };
const bySlug = new Map(packages.map((item) => [item.slug, item]));

assert.equal(bySlug.size, packages.length, 'Duplicate package slug');
assert.equal(new Set(constructors.map((item) => item.slug)).size, constructors.length);
assert.equal(new Set(apps.map((item) => item.slug)).size, apps.length);

const closure = (slug, visiting = new Set()) => {
	assert(bySlug.has(slug), `Unknown package: ${slug}`);
	assert(!visiting.has(slug), `Dependency cycle at ${slug}`);
	const next = new Set(visiting).add(slug);
	return new Set([
		slug,
		...bySlug.get(slug).dependencies.flatMap((dep) => [...closure(dep, next)]),
	]);
};

for (const item of packages) {
	assert(GROUPS.includes(item.group), `Unknown group: ${item.group}`);
	assert(new RegExp(`^${PREFIX[item.group]}(-[a-z0-9]+)+$`).test(item.slug), `Package name does not fit its group: ${item.slug}`);
	assert(STATUSES.includes(item.status), `Unknown status: ${item.slug}`);
	assert(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(item.repo ?? ''), `Repository URL: ${item.slug}`);
	// Every App ITKP npm package uses the @wawjs scope; planned packages have no npm name yet.
	assert(!item.packageId || item.packageId.startsWith('@wawjs/'), `Not in the @wawjs scope: ${item.slug}`);
	assert(!item.packageId || /^(@[a-z0-9-]+\/)?[a-z0-9-]+$/.test(item.packageId), `Invalid npm name: ${item.slug}`);
	// npm packages that are released must have a version.
	assert(item.status !== 'released' || !item.packageId || item.version, `Released without a version: ${item.slug}`);
	assert(item.status === 'released' || !item.current.length || item.status === 'in-progress');
	closure(item.slug);
	for (const slug of item.related) assert(bySlug.has(slug), `Broken related link: ${slug}`);
}

for (const item of constructors) {
	assert(STATUSES.includes(item.status));
	assert(['angular', 'react', 'vue'].includes(item.kind), `Constructor framework: ${item.slug}`);
	assert(['site', 'app'].includes(item.target), `Constructor target: ${item.slug}`);
	assert(item.platforms.length, `Constructor platforms: ${item.slug}`);
	assert(item.generated.length && item.setup.length, `Constructor generated packages and setup: ${item.slug}`);
	for (const slug of [...item.packages, ...item.optional])
		assert(bySlug.has(slug), `Broken constructor reference: ${slug}`);
}

for (const item of apps) {
	assert(STATUSES.includes(item.status));
	assert(
		constructors.some((constructor) => constructor.slug === item.constructorSlug),
		`Unknown constructor for ${item.slug}: ${item.constructorSlug}`,
	);
	assert(item.platforms.length, `App platforms: ${item.slug}`);
	for (const slug of item.packages) assert(bySlug.has(slug), `Broken app reference: ${slug}`);
	for (const part of item.parts) assert(!bySlug.has(part.name), `App part in the framework catalog: ${part.name}`);
}

for (const page of Object.values(docs)) {
	const ids = page.sections.map((section) =>
		section.title
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, ''),
	);
	assert.equal(new Set(ids).size, ids.length, `Duplicate section anchor: ${page.title}`);
	for (const block of page.sections.flatMap((section) => section.blocks)) {
		if (block.type === 'install')
			block.packages.forEach((slug) => assert(bySlug.get(slug)?.packageId, `Not an npm package: ${slug}`));
	}
}

async function* files(directory) {
	for (const entry of await readdir(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) yield* files(file);
		else if (entry.isFile()) yield file;
	}
}

// The site never uses the em dash, in any language or in SEO text.
for await (const file of files(path.join(root, 'src'))) {
	if (/\.(json|ts|html|md|txt)$/.test(file)) {
		assert(!(await readFile(file, 'utf8')).includes('—'), `Em dash in ${file}`);
	}
}

console.log(
	`Catalog valid: ${packages.length} framework packages, ${constructors.length} constructors, ${apps.length} apps, ${Object.keys(docs).length} documentation pages`,
);
