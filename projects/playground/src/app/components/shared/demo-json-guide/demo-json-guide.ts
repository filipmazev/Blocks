import type { InputSignal, OutputEmitterRef, Signal, WritableSignal } from '@angular/core';

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, input, output, signal } from '@angular/core';

import type { IDemoJsonField } from '@playground/interfaces/idemo-json-field.interface';
import type { IDemoProperty } from '@playground/interfaces/idemo-property.interface';
import type { IDemoTokenReference } from '@playground/interfaces/idemo-token-reference.interface';

import { Button, InputField } from '@filip.mazev/blocks/forms';
import { Collapsible } from '@filip.mazev/blocks/primitives';

import { CatalogBrowserService } from '@playground/services/catalog-browser.service';
import {
  demoJsonExample,
  demoJsonFields,
  demoJsonTokenReferences,
  demoTokenReferenceHref,
  describeDemoJsonSchema
} from '@playground/shared/helpers/demo-json-guide.helpers';
import { validateDemoValue } from '@playground/shared/helpers/demo-validation.helpers';

@Component({
  selector: 'app-demo-json-guide',
  imports: [Button, Collapsible, InputField],
  templateUrl: './demo-json-guide.html',
  styleUrl: './demo-json-guide.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DemoJsonGuide {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly catalogBrowserService = inject(CatalogBrowserService);

  protected readonly referenceHref: typeof demoTokenReferenceHref = demoTokenReferenceHref;

  protected readonly expanded: WritableSignal<boolean> = signal(false);

  protected readonly search: WritableSignal<string> = signal('');
  protected readonly catalogError: WritableSignal<string> = signal('');

  protected readonly summary: Signal<string> = computed(() => {
    const schema = this.property().schema;

    return schema ? describeDemoJsonSchema(schema) : 'See the declared type and component usage examples.';
  });
  protected readonly fields: Signal<readonly IDemoJsonField[]> = computed(() => {
    const schema = this.property().schema;

    return this.expanded() && schema ? demoJsonFields(schema) : [];
  });
  protected readonly references: Signal<readonly IDemoTokenReference[]> = computed(() => {
    const schema = this.property().schema;

    return schema ? demoJsonTokenReferences(schema) : [];
  });
  protected readonly filteredFields: Signal<readonly IDemoJsonField[]> = computed(() => {
    const query = this.search().trim().toLowerCase();

    return this.fields().filter((field) => !query || `${field.path} ${field.type} ${field.description} ${field.values}`.toLowerCase().includes(query));
  });
  protected readonly example: Signal<string | undefined> = computed(() => {
    const property = this.property();

    if (!this.expanded() || !property.schema) return undefined;

    const defaults = property.defaultValue;
    const hasExampleData = typeof defaults === 'object' && defaults !== null && Object.keys(defaults).length > 0;
    const example = hasExampleData ? defaults : demoJsonExample(property.schema);

    return example !== undefined && !validateDemoValue(example, property.schema, property.binding) ? JSON.stringify(example, null, 2) : undefined;
  });

  /** JSON property whose declared shape and examples are being inspected. */
  public readonly property: InputSignal<IDemoProperty> = input.required<IDemoProperty>();
  /** Optional editor integration; false keeps documentation references read-only. Defaults to false. */
  public readonly editable: InputSignal<boolean> = input(false);

  /** Emits validated example JSON only when the developer explicitly chooses Use example. */
  public readonly useExample: OutputEmitterRef<string> = output<string>();

  protected async browse(event: MouseEvent, reference: IDemoTokenReference): Promise<void> {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    this.catalogError.set('');

    try {
      await this.catalogBrowserService.open(reference, event.currentTarget instanceof HTMLElement ? event.currentTarget : undefined);
    } catch {
      if (!this.destroyRef.destroyed) this.catalogError.set('Could not open the catalog. Try the link again.');
    }
  }
}
