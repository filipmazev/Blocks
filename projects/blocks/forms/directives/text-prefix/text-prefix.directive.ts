import { Directive } from '@angular/core';

/** Marks a text prefix for baseline-aligned projection into a Blocks form control. */
@Directive({ selector: '[bxTextPrefix]', host: { class: 'bx-field-prefix bx-field-text-adornment' } })
// eslint-disable-next-line @typescript-eslint/no-extraneous-class -- Projection marker for baseline-aligned text.
export class TextPrefixDirective {}
