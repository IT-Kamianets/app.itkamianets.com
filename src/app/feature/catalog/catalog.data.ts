import type { IconName } from '../../shared/icon/icons';
import appsData from '../../../data/catalog/apps.json';
import constructorsData from '../../../data/catalog/constructors.json';
import packagesData from '../../../data/catalog/packages.json';

/** Where the @wawjs front-end packages and starters live. Every package also carries its own `repo` URL. */
export const GITHUB_ORG_URL = 'https://github.com/WebArtWork';
/** This website's own repository. */
export const SITE_REPO_URL = 'https://github.com/IT-Kamianets/app.itkamianets.com';

/** Where a package, starter or app is: only described, being written, or published. */
export type CatalogStatus = 'planned' | 'in-progress' | 'released';

export interface CatalogPackage {
	slug: string;
	name: string;
	group: string;
	status: CatalogStatus;
	summary: string;
	purpose: string;
	dependencies: string[];
	/** Empty until the first release. */
	version: string;
	license: string;
	/** The package's GitHub repository. */
	repo: string;
	/** The npm package name. Empty for packages that are not on npm. */
	packageId: string;
	install: string;
	requirements: string[];
	usage: string;
	/** What the package does today; empty while it is planned. */
	current: string[];
	features: string[];
	examples: string[];
	roadmap: string[];
	related: string[];
	/** Optional packages or tools the code supports when present, one sentence each. */
	optional: string[];
	/** The most useful public members (or schema files), with one sentence each. Planned names may change. */
	api: { name: string; text: string }[];
	/** A short code sample using the API; empty when there is none. */
	example: string;
}

/** The UI framework a starter is built on. */
export type AppFramework = 'angular' | 'react' | 'vue';

/** A site prerenders for search engines; an app runs in the browser and may ship to phones and desktop. */
export type AppTarget = 'site' | 'app';

export interface CatalogConstructor {
	slug: string;
	name: string;
	icon: IconName;
	/** The UI framework the starter is built on. */
	kind: AppFramework;
	/** Whether the starter makes a prerendered site or a browser app. */
	target: AppTarget;
	tagline: string;
	status: CatalogStatus;
	/** The starter repository developers clone to start a project of this kind. */
	repo: string;
	description: string;
	/** The kinds of projects this starter suits. */
	agentTypes: string[];
	/** Projects built from this starter. */
	examples: string[];
	/** Framework packages every project of this kind starts with. */
	packages: string[];
	/** Framework packages a project usually adds for its domain. */
	optional: string[];
	/** Where the project ships: web, Android, iOS, desktop. */
	platforms: string[];
	features: string[];
	/** What the starter repository contains. */
	contents: { path: string; text: string }[];
	/** How a new project of this kind is named. */
	generated: string[];
	/** The setup steps after cloning. */
	setup: string[];
}

/** A site or app built on the framework, listed so others can see what it looks like in production. */
export interface CatalogApp {
	slug: string;
	name: string;
	icon: IconName;
	tagline: string;
	status: CatalogStatus;
	description: string;
	/** The live address. */
	url: string;
	/** The project's repository. */
	repo: string;
	/** The starter the project was built from. */
	constructorSlug: string;
	/** Framework packages the project uses. */
	packages: string[];
	/** The project's own parts: pages, features and native shells. */
	parts: { name: string; text: string; url?: string }[];
	/** Where it ships: web, Android, iOS, desktop. */
	platforms: string[];
	features: string[];
	roadmap: string[];
}

export interface PackageGroup {
	name: string;
	packages: CatalogPackage[];
}

export const catalogPackages = packagesData as CatalogPackage[];
export const catalogConstructors = constructorsData as CatalogConstructor[];
export const catalogApps = appsData as CatalogApp[];

/** Shared styles first, then one group per UI framework, then the native plugins every framework uses. */
const PACKAGE_GROUP_ORDER = ['Styles', 'Angular', 'React', 'Vue', 'Capacitor'];

export const packageGroups: PackageGroup[] = PACKAGE_GROUP_ORDER.map((name) => ({
	name,
	packages: catalogPackages.filter((item) => item.group === name),
})).filter((group) => group.packages.length > 0);

export const STATUS_LABELS: Record<CatalogStatus, string> = {
	planned: 'Planned',
	'in-progress': 'In progress',
	released: 'Released',
};

/** A repository URL: full URLs stay as they are, bare names are in the WebArtWork organization. */
export const repoUrl = (repo: string) => (repo.startsWith('https://') ? repo : `${GITHUB_ORG_URL}/${repo}`);

export const findPackage = (slug: string) => catalogPackages.find((item) => item.slug === slug);

export const findConstructor = (slug: string) =>
	catalogConstructors.find((item) => item.slug === slug);

export const findApp = (slug: string) => catalogApps.find((item) => item.slug === slug);

export const FRAMEWORK_LABELS: Record<AppFramework, string> = {
	angular: 'Angular',
	react: 'React',
	vue: 'Vue',
};

export const TARGET_LABELS: Record<AppTarget, string> = {
	site: 'Site',
	app: 'App',
};

export interface DependencyLevel {
	level: number;
	packages: CatalogPackage[];
}

/** Groups packages by dependency depth: level 0 has no dependencies, level 1 depends on level 0, and so on. */
export const dependencyLevels: DependencyLevel[] = (() => {
	const levels = new Map<string, number>();
	const levelOf = (slug: string): number => {
		const known = levels.get(slug);
		if (known !== undefined) {
			return known;
		}
		const dependencies = findPackage(slug)?.dependencies ?? [];
		const level = dependencies.length ? Math.max(...dependencies.map(levelOf)) + 1 : 0;
		levels.set(slug, level);
		return level;
	};
	catalogPackages.forEach((item) => levelOf(item.slug));
	const max = Math.max(...levels.values());
	return Array.from({ length: max + 1 }, (_, level) => ({
		level,
		packages: catalogPackages.filter((item) => levels.get(item.slug) === level),
	}));
})();

/** One npm command for the given packages; npm resolves their dependencies itself. */
export function installCommand(slugs: string[]): string {
	const ids = slugs.map((slug) => {
		const item = findPackage(slug);
		if (!item?.packageId) throw new Error(`Not an npm package: ${slug}`);
		return item.packageId;
	});
	return `npm install ${ids.join(' ')}`;
}
