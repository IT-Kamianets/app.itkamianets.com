import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
	catalogApps,
	catalogConstructors,
	catalogPackages,
	GITHUB_ORG_URL,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './landing.component.html',
})
export class LandingComponent {
	protected readonly packages = catalogPackages;
	protected readonly apps = catalogApps;
	protected readonly constructors = catalogConstructors;
	protected readonly orgUrl = GITHUB_ORG_URL;
	/** The same folders in Angular, React and Vue (see the Architecture docs). */
	protected readonly structure = `src/
  app/
    pages/<page>/        one folder per route
    layouts/<layout>/    topbar, footer, sidebar
    feature/<feature>/   API calls, state, types, tests
    shared/<name>/       UI used in more than one place
  data/<feature>/        bundled JSON content
  i18n/<lang>.json       translations, English text as the key
  styles/_theme.scss     design tokens, light and dark`;

	/** One web build, then the native shells. */
	protected readonly platforms = `npm run build        # the web build in dist/
npx cap add android  # once: the Android project
npx cap add ios      # once, on macOS: the iOS project
npx cap sync         # copy the web build into both
npm run electron     # the desktop window`;
}
