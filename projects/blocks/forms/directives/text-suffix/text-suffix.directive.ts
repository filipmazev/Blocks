import { Directive } from '@angular/core';

/** Marks a text suffix for baseline-aligned projection into a Blocks form control. */
@Directive({ selector: '[bxTextSuffix]', host: { class: 'bx-field-suffix bx-field-text-adornment' } })
// eslint-disable-next-line @typescript-eslint/no-extraneous-class -- Projection marker for baseline-aligned text.
export class TextSuffixDirective {}
