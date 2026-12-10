import type { WritableSignal } from '@angular/core';

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import type { IPhoneNumberValue } from '@filip.mazev/blocks/forms';

import { Button, InputField, PhoneInput, SlideToggle } from '@filip.mazev/blocks/forms';

@Component({
  selector: 'app-phone-input-examples',
  imports: [Button, InputField, JsonPipe, PhoneInput, SlideToggle],
  templateUrl: './phone-input-examples.html',
  styleUrl: './phone-input-examples.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PhoneInputExamples {
  protected readonly phone: WritableSignal<IPhoneNumberValue | null> = signal<IPhoneNumberValue | null>({ e164: '+38970123456', extension: '12' });

  protected readonly freeText: WritableSignal<string | number | null> = signal<string | number | null>('+389 (70) 123-456');

  protected readonly readOnly: WritableSignal<boolean> = signal(false);
  protected readonly disabled: WritableSignal<boolean> = signal(false);

  protected reset(editor: PhoneInput): void {
    this.phone.set(null);
    editor.reset();
  }
}
