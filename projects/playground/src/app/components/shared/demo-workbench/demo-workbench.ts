import type { ComponentRef, InputSignal, Signal, TemplateRef, Type, WritableSignal } from '@angular/core';

import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  linkedSignal,
  outputBinding,
  signal,
  untracked,
  viewChild,
  ViewContainerRef
} from '@angular/core';

import type { IBorderConfig } from '@filip.mazev/blocks/core';
import type { IBxSelectOption } from '@filip.mazev/blocks/forms';
import type { ModalRef } from '@filip.mazev/blocks/modal';
import type { SidePanelBreakpoints } from '@filip.mazev/blocks/primitives';
import type { ICodeFile } from '@playground/interfaces/icode-file.interface';
import type { IDemoAction } from '@playground/interfaces/idemo-action.interface';
import type { IDemoLogEntry } from '@playground/interfaces/idemo-log-entry.interface';
import type { IDemoProperty } from '@playground/interfaces/idemo-property.interface';
import type { IDemoStory } from '@playground/interfaces/idemo-story.interface';
import type { DemoArgs, DemoValue } from '@playground/types/demo.types';

import { WindowDimensionsService } from '@filip.mazev/blocks/core';
import { BxSurfaceDirective } from '@filip.mazev/blocks/effects';
import { subscribeFrame } from '@filip.mazev/blocks/effects/runtime';
import { Button, Checkbox, InputField, Select } from '@filip.mazev/blocks/forms';
import { Icon } from '@filip.mazev/blocks/icons';
import { ModalService } from '@filip.mazev/blocks/modal';
import {
  BottomDrawer,
  Collapsible,
  ResizeHandleDirective,
  SidePanel,
  SidePanelHeaderDirective,
  SidePanelLayout,
  Skeleton,
  Tab,
  TabContentDirective,
  Tabs,
  Tag,
  TooltipDirective
} from '@filip.mazev/blocks/primitives';

import { Code } from '@playground/components/shared/code/code';
import { DemoInspectorModal } from '@playground/components/shared/demo-inspector-modal/demo-inspector-modal';
import { DemoJsonGuide } from '@playground/components/shared/demo-json-guide/demo-json-guide';
import { DEMO_STORIES } from '@playground/generated/demo-stories/constants/demo-stories.constants';
import { DemoLayoutService } from '@playground/services/demo-layout.service';
import { DEMO_LAYOUT_DEFAULTS } from '@playground/shared/constants/demo-layout.constants';
import { DEMO_PROPERTY_BADGES } from '@playground/shared/constants/demo-property-badges.constants';
import { demoSourceFiles, describeDemoPayload } from '@playground/shared/helpers/demo-source.helpers';
import { validateDemoConstraints, validateDemoValue } from '@playground/shared/helpers/demo-validation.helpers';

@Component({
  selector: 'app-demo-workbench',
  imports: [
    BottomDrawer,
    NgTemplateOutlet,
    Button,
    Checkbox,
    InputField,
    Select,
    Icon,
    Tabs,
    Tag,
    Tab,
    TabContentDirective,
    BxSurfaceDirective,
    Code,
    DemoJsonGuide,
    Collapsible,
    ResizeHandleDirective,
    Skeleton,
    SidePanel,
    SidePanelHeaderDirective,
    SidePanelLayout,
    TooltipDirective
  ],
  templateUrl: './demo-workbench.html',
  styleUrl: './demo-workbench.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DemoWorkbench {
  private readonly modalService = inject(ModalService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly windowDimensionsService = inject(WindowDimensionsService);
  private readonly demoLayoutService = inject(DemoLayoutService);

  private readonly loadedComponents: Map<string, Type<unknown>> = new Map();

  private readonly inspector: Signal<TemplateRef<unknown> | undefined> = viewChild('inspector');
  private readonly preview: Signal<ViewContainerRef | undefined> = viewChild('preview', { read: ViewContainerRef });

  protected readonly args: WritableSignal<DemoArgs> = signal({});

  protected readonly search: WritableSignal<string> = signal('');

  protected readonly events: WritableSignal<readonly IDemoLogEntry[]> = signal([]);
  protected readonly errors: WritableSignal<Readonly<Record<string, string>>> = signal({});
  protected readonly drafts: WritableSignal<Readonly<Record<string, string>>> = signal({});

  protected readonly loadError: WritableSignal<string> = signal('');

  protected readonly loading: WritableSignal<boolean> = signal(true);
  protected readonly panelOpen: WritableSignal<boolean> = signal(true);

  protected readonly overlayOpen: WritableSignal<boolean> = linkedSignal({
    source: () => (this.active() && this.compact() ? (this.phone() ? 'drawer' : 'modal') : null),
    computation: () => false
  });

  protected readonly inspectorLimit: WritableSignal<number> = signal(Infinity);

  protected readonly panelWidth: WritableSignal<number | string> = this.demoLayoutService.panelWidth;
  protected readonly resultsHeight: WritableSignal<number> = this.demoLayoutService.resultsHeight;

  protected readonly showLoading: WritableSignal<boolean> = signal(false);

  protected readonly propertyBadges: typeof DEMO_PROPERTY_BADGES = DEMO_PROPERTY_BADGES;
  protected readonly layoutDefaults: typeof DEMO_LAYOUT_DEFAULTS = DEMO_LAYOUT_DEFAULTS;
  protected readonly panelBreakpoints: SidePanelBreakpoints = { xl: 'push' };
  protected readonly panelStyle: IBorderConfig = { radius: 'lg', visible: true };

  protected readonly phone: Signal<boolean> = computed(() => this.windowDimensionsService.isBelow('md'));
  protected readonly medium: Signal<boolean> = computed(() => !this.phone() && this.windowDimensionsService.isBelow('xl'));
  protected readonly compact: Signal<boolean> = computed(() => this.windowDimensionsService.isBelow('xl'));
  protected readonly previewSize: Signal<string> = computed(() => {
    const size = this.args()['size'] ?? (this.storyId() === 'page-container' ? 'xl' : 'lg');
    const width = this.windowDimensionsService.breakpoints[size as keyof typeof this.windowDimensionsService.breakpoints];

    return size === 'full' ? 'Full width · fits the available preview' : `${String(size)} · maximum ${width}px · fits the available preview`;
  });
  protected readonly story: Signal<IDemoStory | undefined> = computed(() => DEMO_STORIES[this.storyId()]);
  protected readonly files: Signal<ICodeFile[]> = computed(() => {
    const story = this.story();

    return story ? demoSourceFiles(story, this.args()) : [];
  });
  protected readonly controls: Signal<readonly IDemoProperty[]> = computed(() =>
    this.filteredProperties().filter(
      (property) =>
        (property.kind === 'input' || property.kind === 'model') &&
        (!property.visibleWhen || this.args()[property.visibleWhen.property] === property.visibleWhen.value)
    )
  );
  protected readonly filteredProperties: Signal<readonly IDemoProperty[]> = computed(() => {
    const query = this.search().toLowerCase().trim();

    return this.story()?.properties.filter((property) => `${property.name} ${property.type} ${property.description}`.toLowerCase().includes(query)) ?? [];
  });

  public readonly storyId: InputSignal<string> = input.required<string>();
  public readonly active: InputSignal<boolean> = input(true);

  public readonly actionsTemplate: Signal<TemplateRef<unknown> | undefined> = viewChild<TemplateRef<unknown>>('workbenchActions');

  private inspectorModal: ModalRef<TemplateRef<unknown>, undefined> | undefined;
  private loadingTimer: ReturnType<typeof setTimeout> | undefined;
  private component: ComponentRef<unknown> | undefined;
  private revision: number = 0;
  private sequence: number = 0;

  constructor() {
    effect((onCleanup) => {
      const medium = this.medium();
      const compact = this.compact();
      const open = this.active() && this.overlayOpen();
      const inspector = this.inspector();

      untracked(() => {
        if (compact && open) {
          const batchSize = medium ? 8 : 4;

          let waitingForShell = !medium;

          this.inspectorLimit.set(waitingForShell ? 0 : batchSize);
          onCleanup(
            subscribeFrame(() => {
              if (waitingForShell) {
                waitingForShell = false;

                return true;
              }

              const limit = this.inspectorLimit() + batchSize;
              const more = limit < (this.story()?.properties.length ?? 0);

              this.inspectorLimit.set(more ? limit : Infinity);

              return more;
            })
          );
        } else this.inspectorLimit.set(Infinity);

        if (medium && open && inspector && !this.inspectorModal) {
          const modal = this.modalService.open<TemplateRef<unknown>, undefined>(DemoInspectorModal, {
            data: inspector,
            header: { text: 'Properties', icon: { name: 'sliders-horizontal' } },
            style: { layout: 'right', breakpoints: {}, contentWrapper: false, wrapperStyles: 'width: min(100vw, 36rem); max-width: 100vw' }
          });

          this.inspectorModal = modal;
          modal.afterClosed().subscribe(() => {
            if (this.inspectorModal !== modal) return;

            this.inspectorModal = undefined;
            this.overlayOpen.set(false);
          });
        } else if ((!medium || !open) && this.inspectorModal) {
          const modal = this.inspectorModal;

          this.inspectorModal = undefined;
          modal.close('cancel');
        }
      });
    });
    effect(() => {
      const story = this.story();
      const preview = this.preview();

      if (!story || !preview) return;

      untracked(() => {
        this.reset(false);
        this.events.set([]);
        this.search.set('');
        this.mount(story, preview);
      });
    });
    effect(() => {
      const args = this.args();

      this.component?.setInput('args', args);
    });
    this.destroyRef.onDestroy(() => {
      this.inspectorModal?.close('cancel');
      this.revision++;
      clearTimeout(this.loadingTimer);
    });
  }

  protected toggleProperties(): void {
    const open = this.compact() ? this.overlayOpen : this.panelOpen;

    open.update((value) => !value);
  }

  protected setSearch(value: string | number | null): void {
    this.search.set(String(value ?? ''));
  }

  protected reset(remount: boolean = true): void {
    const story = this.story();

    if (!story) return;

    this.args.set(structuredClone(story.args));
    this.errors.set({});
    this.drafts.set({});

    const preview = this.preview();

    if (remount && preview) this.mount(story, preview);
  }

  protected setValue(property: IDemoProperty, value: unknown): void {
    let parsed: DemoValue = value as DemoValue;

    try {
      if (property.editor === 'select' && value === null && !property.nullable) parsed = undefined;

      if (property.editor === 'json' && typeof value === 'string') parsed = value.trim() === '' ? undefined : (JSON.parse(value) as DemoValue);

      if (property.schema) {
        const error = validateDemoValue(parsed, property.schema, property.binding);

        if (error) throw new Error(error);
      }

      if (property.editor === 'number' && (value === '' || value === null || value === undefined)) {
        if (!property.optional && !property.nullable) throw new Error('Enter a number.');

        parsed = property.nullable ? null : undefined;
      }

      if (property.editor === 'number' && value !== undefined && value !== null && value !== '') {
        parsed = Number(value);

        if (!Number.isFinite(parsed)) throw new Error('Enter a finite number.');
      }

      if (property.constraints) {
        const error = validateDemoConstraints(parsed, property.constraints, this.args());

        if (error) throw new Error(error);
      }

      this.args.update((args) => {
        if (!property.path) return { ...args, [property.name]: parsed };

        const parent = args[property.path[0]];
        const hasEnabledField = this.story()?.properties.some((entry) => entry.path?.[0] === property.path?.[0] && entry.path?.[1] === 'enabled');
        const configuration = typeof parent === 'boolean' && hasEnabledField ? { enabled: parent } : (parent as Record<string, DemoValue>);

        return { ...args, [property.path[0]]: { ...configuration, [property.path[1]]: parsed } };
      });
      this.errors.update((errors) => ({ ...errors, [property.name]: '' }));
      this.clearDraft(property.name);
    } catch (error: unknown) {
      this.drafts.update((drafts) => ({ ...drafts, [property.name]: String(value ?? '') }));
      this.errors.update((errors) => ({ ...errors, [property.name]: error instanceof Error ? error.message : 'Enter valid JSON.' }));
    }
  }

  protected retry(): void {
    const story = this.story();
    const preview = this.preview();

    if (story && preview) this.mount(story, preview);
  }

  protected textValue(property: IDemoProperty): string {
    const draft = this.drafts()[property.name];

    if (draft !== undefined) return draft;

    const value = this.propertyValue(property);

    return property.editor === 'json' ? (JSON.stringify(value, null, 2) ?? '') : value === undefined || value === null ? '' : String(value);
  }

  protected propertyValue(property: IDemoProperty): DemoValue {
    if (!property.path) return this.args()[property.name];

    const parent = this.args()[property.path[0]];

    if (typeof parent === 'boolean' && property.path[1] === 'enabled') return parent;

    return parent && typeof parent === 'object' && !Array.isArray(parent) ? (parent as Record<string, DemoValue>)[property.path[1]] : undefined;
  }

  protected booleanValue(property: IDemoProperty): boolean {
    return this.propertyValue(property) === true;
  }

  protected options(property: IDemoProperty): IBxSelectOption<DemoValue>[] {
    return property.options?.map((value) => ({ label: String(value), value })) ?? [];
  }

  protected propertyHelp(property: IDemoProperty): string {
    return `${property.description}\nType: ${property.type}\nDefault: ${property.defaultExpression}`;
  }

  protected log(action: IDemoAction): void {
    const property = this.story()?.properties.find(
      (entry) => entry.kind === 'model' && `${entry.binding}Change` === action.name && entry.editor !== 'documentation'
    );

    if (property) {
      this.args.update((args) => ({ ...args, [property.name]: action.payload as DemoValue }));
      this.errors.update((errors) => ({ ...errors, [property.name]: '' }));
      this.clearDraft(property.name);
    }

    this.events.update((events) => [{ id: ++this.sequence, name: action.name, payload: describeDemoPayload(action.payload) }, ...events].slice(0, 100));
  }

  //#region Helpers

  private clearDraft(name: string): void {
    this.drafts.update((drafts) => Object.fromEntries(Object.entries(drafts).filter(([key]) => key !== name)));
  }

  private mount(story: IDemoStory, preview: ViewContainerRef): void {
    const revision = ++this.revision;
    const cached = this.loadedComponents.get(story.id);

    clearTimeout(this.loadingTimer);
    this.showLoading.set(false);
    this.loadError.set('');
    preview.clear();
    this.component = undefined;

    if (cached) {
      this.renderPreview(cached, preview);

      return;
    }

    this.loading.set(true);
    this.loadingTimer = setTimeout(() => {
      if (revision === this.revision && !this.destroyRef.destroyed) this.showLoading.set(true);
    }, 200);
    void story
      .load()
      .then((component) => {
        if (revision !== this.revision || this.destroyRef.destroyed) return;

        this.loadedComponents.set(story.id, component);
        this.renderPreview(component, preview);
      })
      .catch(() => {
        if (revision !== this.revision || this.destroyRef.destroyed) return;

        clearTimeout(this.loadingTimer);
        this.showLoading.set(false);
        this.loadError.set('The component example could not be loaded. Try again.');
        this.loading.set(false);
      });
  }

  private renderPreview(component: Type<unknown>, preview: ViewContainerRef): void {
    clearTimeout(this.loadingTimer);
    this.component = preview.createComponent(component, { bindings: [outputBinding<IDemoAction>('action', (action) => this.log(action))] });
    this.component.setInput('args', this.args());
    this.showLoading.set(false);
    this.loading.set(false);
  }

  //#endregion
}
