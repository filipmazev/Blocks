import type { InputSignal, Signal } from '@angular/core';

import { computed, Directive, inject, input } from '@angular/core';

import { CodeHighlightService } from '@playground/services/code-highlight.service';

/** Paints highlighted code in the initial Angular render without deferred DOM clearing or theme requests. */
@Directive({
  selector: 'code[appCodeHighlight]',
  host: { class: 'hljs', '[innerHTML]': 'highlighted()' }
})
export class CodeHighlightDirective {
  private readonly codeHighlightService = inject(CodeHighlightService);

  protected readonly highlighted: Signal<string> = computed(() => this.codeHighlightService.highlight(this.code() ?? '', this.language()));

  public readonly code: InputSignal<string | null> = input<string | null>('', { alias: 'appCodeHighlight' });
  public readonly language: InputSignal<string> = input.required<string>();
}
