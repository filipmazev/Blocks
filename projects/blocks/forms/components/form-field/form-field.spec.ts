import { TestBed } from '@angular/core/testing';

import { FormFieldTestHost } from '@forms/classes/form-field-test-host.spec';

import { FormField } from './form-field';

describe('FormField', () => {
  it('creates an empty shell', async () => {
    const fixture = TestBed.createComponent(FormField);

    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
    fixture.destroy();
  });

  it('associates labels, descriptions and shell errors with the registered native editor, preserving consumer descriptions', async () => {
    const fixture = TestBed.createComponent(FormFieldTestHost);

    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const editor = root.querySelector('#amount') as HTMLInputElement;
    const button = root.querySelector('button') as HTMLButtonElement;

    expect(editor.labels?.[0].textContent?.trim()).toBe('Amount in dollars');
    expect(editor.getAttribute('aria-describedby')?.split(' ')).toContain('consumer-help');
    expect(root.querySelector('.bx-field-prefix')).toBeTruthy();
    fixture.componentInstance.error.set('Amount could not be saved');
    await fixture.whenStable();
    expect(editor.getAttribute('aria-invalid')).toBe('true');
    expect(button.hasAttribute('aria-invalid')).toBeFalse();
    expect(button.hasAttribute('aria-describedby')).toBeFalse();
    fixture.componentInstance.error.set(undefined);
    await fixture.whenStable();
    expect(editor.getAttribute('aria-invalid')).toBe('false');
    expect(editor.getAttribute('aria-describedby')?.split(' ')).toContain('consumer-help');
    fixture.destroy();
  });

  it('respects an explicit raw editor ID when several inputs are projected', async () => {
    const fixture = TestBed.createComponent(FormFieldTestHost);

    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const target = root.querySelector('#raw-target') as HTMLInputElement;
    const other = root.querySelector('#raw-other') as HTMLInputElement;

    expect(target.getAttribute('aria-invalid')).toBe('true');
    expect(target.getAttribute('aria-describedby')).toBe('raw-target-description');
    expect(other.hasAttribute('aria-invalid')).toBeFalse();
    expect(other.hasAttribute('aria-describedby')).toBeFalse();
    fixture.destroy();
  });
});
