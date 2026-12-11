import { ChangeDetectionStrategy, Component } from '@angular/core';

import { IconBrowser } from '@playground/components/shared/icon-browser/icon-browser';

/** Standalone route hosting the reusable icon browser. */
@Component({
  selector: 'app-icon-catalog',
  imports: [IconBrowser],
  templateUrl: './icon-catalog.html',
  styleUrl: './icon-catalog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
// eslint-disable-next-line @typescript-eslint/no-extraneous-class -- Angular requires a component class for this route template.
export class IconCatalog {}
