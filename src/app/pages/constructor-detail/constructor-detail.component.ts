import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
	catalogApps,
	findConstructor,
	FRAMEWORK_LABELS,
	repoUrl,
	STATUS_LABELS,
	TARGET_LABELS,
} from '../../feature/catalog/catalog.data';
import { CodeBlockComponent } from '../../shared/code-block/code-block.component';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, CodeBlockComponent, TrPipe],
	templateUrl: './constructor-detail.component.html',
})
export class ConstructorDetailComponent {
	protected readonly item = findConstructor(
		inject(ActivatedRoute).snapshot.data['slug'] as string,
	)!;
	protected readonly repo = repoUrl(this.item.repo);
	protected readonly frameworkLabel = FRAMEWORK_LABELS[this.item.kind];
	protected readonly targetLabel = TARGET_LABELS[this.item.target];
	protected readonly statusLabel = STATUS_LABELS[this.item.status];
	/** Sites and apps built from this starter; each links to its page. */
	protected readonly builtWith = catalogApps
		.filter((app) => app.constructorSlug === this.item.slug)
		.map((app) => ({ name: app.name, slug: app.slug }));
	protected readonly generated = this.item.generated.join('\n');
}
