import type { InputSignal, Signal } from '@angular/core';

import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, ElementRef, inject, input } from '@angular/core';

import { Tab, TabContentDirective, Tabs } from '@filip.mazev/blocks/primitives';

import { Code } from '@playground/components/shared/code/code';
import { Readme } from '@playground/components/shared/readme/readme';
import { CODE_SNIPPETS } from '@playground/generated/documentation';
import { ICodeFile } from '@playground/interfaces/icode-file.interface';

@Component({
  selector: 'app-component-info',
  imports: [Readme, Code, Tabs, Tab, TabContentDirective],
  templateUrl: './component-info.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './component-info.scss'
})
export class ComponentInfo {
  private readonly nativeElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  // Only documentation views resolve bundled examples. Studio and workbench previews supply live code.
  protected readonly resolvedFiles: Signal<ICodeFile[]> = computed(() =>
    this.codeFiles().map((file) => (file.content !== undefined ? file : { ...file, content: CODE_SNIPPETS[file.path.replace(/^\/+/, '')] }))
  );

  public readonly matchHeight: InputSignal<HTMLElement | undefined> = input<HTMLElement>();
  public readonly codeFiles: InputSignal<ICodeFile[]> = input.required<ICodeFile[]>();
  public readonly readmePath: InputSignal<string> = input.required<string>();

  constructor() {
    afterRenderEffect((onCleanup) => {
      const target = this.matchHeight();

      if (!target) return;

      const resize = () => (this.nativeElement.style.height = `${target.getBoundingClientRect().height}px`);

      resize();

      const observer = new ResizeObserver(resize);

      observer.observe(target);
      onCleanup(() => {
        observer.disconnect();
        this.nativeElement.style.removeProperty('height');
      });
    });
  }
}
