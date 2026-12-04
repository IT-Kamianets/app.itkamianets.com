import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TrPipe } from '../../shared/translate/tr.pipe';
import {
	catalogConstructors,
	FRAMEWORK_LABELS,
	STATUS_LABELS,
	TARGET_LABELS,
} from '../../feature/catalog/catalog.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
	imports: [RouterLink, IconComponent, TrPipe],
	templateUrl: './constructors.component.html',
})
export class ConstructorsComponent {
	protected readonly constructors = catalogConstructors;
	protected readonly frameworkLabels = FRAMEWORK_LABELS;
	protected readonly targetLabels = TARGET_LABELS;
	protected readonly statusLabels = STATUS_LABELS;
}
