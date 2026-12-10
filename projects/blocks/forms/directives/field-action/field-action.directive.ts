import { Directive } from '@angular/core';

/** Apply the shared field-action geometry and interaction states to a native suffix or prefix button. */
@Directive({ selector: 'button[bxFieldAction]', host: { class: 'bx-field-action' } })
// eslint-disable-next-line @typescript-eslint/no-extraneous-class -- Shared styling marker; native buttons retain their behavior and semantics.
export class FieldActionDirective {}
