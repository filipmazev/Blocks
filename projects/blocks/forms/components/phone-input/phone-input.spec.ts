import { TestBed } from '@angular/core/testing';

import { PhoneInputTestHost } from '@forms/classes/phone-input-test-host.spec';
import { INTERNATIONAL_PHONE_ADAPTER } from '@forms/constants/phone-number.constants';
import { IPhoneNumberAdapter } from '@forms/interfaces/iphone-number-adapter.interface';
import { BX_PHONE_NUMBER_ADAPTER } from '@forms/tokens/phone-number-adapter.token';

import { PhoneInput } from './phone-input';

describe('PhoneInput', () => {
  it('parses international punctuation and extensions while rejecting incomplete or non-international text', () => {
    expect(INTERNATIONAL_PHONE_ADAPTER.parse('+389 (70) 123-456 ext. 12')).toEqual({ e164: '+38970123456', extension: '12' });
    expect(INTERNATIONAL_PHONE_ADAPTER.parse('070123456')).toBeNull();
    expect(INTERNATIONAL_PHONE_ADAPTER.parse('+')).toBeNull();
    expect(INTERNATIONAL_PHONE_ADAPTER.parse('+0123456')).toBeNull();
    expect(INTERNATIONAL_PHONE_ADAPTER.parse('+1234567890123456')).toBeNull();
    expect(INTERNATIONAL_PHONE_ADAPTER.format({ e164: '+38970123456', extension: '12' })).toBe('+38970123456 ext. 12');
  });

  it('keeps invalid text visible and preserves the canonical value; reset discards the invalid draft', async () => {
    const fixture = TestBed.createComponent(PhoneInput);
    const value = { e164: '+38970123456' };

    fixture.componentRef.setInput('value', value);
    await fixture.whenStable();

    const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');

    editor.value = '+';
    editor.dispatchEvent(new Event('input'));
    editor.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(editor.value).toBe('+');
    expect(fixture.componentInstance.value()).toBe(value);
    expect(fixture.componentInstance.invalidDraft()).toBeTrue();
    fixture.componentInstance.reset();
    await fixture.whenStable();
    expect(editor.value).toBe('+38970123456');
    expect(fixture.componentInstance.invalidDraft()).toBeFalse();
    fixture.destroy();
  });

  it('defers canonical commits on blur and reports parse errors to signal forms', async () => {
    const fixture = TestBed.createComponent(PhoneInputTestHost);

    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const editor = root.querySelector('#phone-blur') as HTMLInputElement;
    const signalEditor = root.querySelector('#phone-signal') as HTMLInputElement;

    editor.value = '+389 70 123 456';
    editor.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.phone.value).toBeNull();
    editor.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(fixture.componentInstance.phone.value).toEqual({ e164: '+38970123456' });
    editor.value = '+';
    editor.dispatchEvent(new Event('input'));
    editor.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(fixture.componentInstance.phone.invalid).toBeTrue();
    signalEditor.value = '+';
    signalEditor.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.account.phone().invalid()).toBeTrue();
    expect(
      fixture.componentInstance.account
        .phone()
        .errors()
        .some((error) => error.kind === 'phone')
    ).toBeTrue();
    signalEditor.value = '+389 70 123 456';
    signalEditor.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.accountModel().phone).toEqual({ e164: '+38970123456' });
    expect(fixture.componentInstance.account.phone().invalid()).toBeFalse();
    fixture.destroy();
  });

  it('resolves instance adapters before the application provider and guards readonly country changes', async () => {
    const shared: IPhoneNumberAdapter = { parse: () => ({ e164: '+441234567890' }), format: (value) => value.e164 };
    const instance: IPhoneNumberAdapter = { parse: () => ({ e164: '+38970123456' }), format: (value) => value.e164 };

    TestBed.configureTestingModule({ providers: [{ provide: BX_PHONE_NUMBER_ADAPTER, useValue: shared }] });

    const fixture = TestBed.createComponent(PhoneInput);

    fixture.componentRef.setInput('adapter', instance);
    fixture.componentRef.setInput('countries', [
      { code: 'MK', label: 'North Macedonia +389' },
      { code: 'GB', label: 'United Kingdom +44' }
    ]);
    fixture.componentInstance.country.set('MK');
    await fixture.whenStable();

    const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');

    editor.value = '070123456';
    editor.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual({ e164: '+38970123456' });
    fixture.componentRef.setInput('readOnly', true);
    await fixture.whenStable();
    select.value = 'GB';
    select.dispatchEvent(new Event('change'));
    expect(select.value).toBe('MK');
    expect(fixture.componentInstance.country()).toBe('MK');
    fixture.componentInstance.focus();
    expect(editor.ownerDocument.activeElement).toBe(editor);
    fixture.destroy();
  });
});
