import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catalogApps, STATUS_LABELS } from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';
import { TrPipe } from '../../shared/translate/tr.pipe';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './apps.component.html',
})
export class AppsComponent {
	protected readonly apps = catalogApps;
	protected readonly statusLabels = STATUS_LABELS;
}
