import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { InputFieldTestHost } from '@forms/classes/input-field-test-host.spec';

import { InputField } from './input-field';

describe('InputField', () => {
  let component: InputField;
  let fixture: ComponentFixture<InputField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [InputField, InputFieldTestHost] }).compileComponents();
    fixture = TestBed.createComponent(InputField);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('reveals the same password editor while preserving selection and value; reset conceals it', async () => {
    fixture.componentRef.setInput('type', 'password');
    fixture.componentRef.setInput('value', 'secret value');
    await fixture.whenStable();

    const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');

    editor.setSelectionRange(2, 6);
    component.togglePassword();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input')).toBe(editor);
    expect(editor.type).toBe('text');
    expect(editor.selectionStart).toBe(2);
    expect(editor.selectionEnd).toBe(6);
    expect(component.value()).toBe('secret value');
    expect(fixture.nativeElement.querySelector('button').getAttribute('aria-label')).toBe('Hide password');
    component.reset();
    await fixture.whenStable();
    expect(editor.type).toBe('password');
  });

  it('allows reveal and copy in readonly mode but restores rejected edits for both readonly inputs', async () => {
    fixture.componentRef.setInput('type', 'password');
    fixture.componentRef.setInput('value', 'original');

    for (const key of ['readonly', 'readOnly']) {
      fixture.componentRef.setInput(key, true);
      await fixture.whenStable();

      const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');

      editor.value = 'rejected';
      editor.dispatchEvent(new Event('input'));
      expect(editor.value).toBe('original');
      expect(component.value()).toBe('original');
      component.togglePassword();
      await fixture.whenStable();
      expect(editor.type).toBe('text');
      component.reset();
      fixture.componentRef.setInput(key, false);
    }

    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    component.togglePassword();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input').type).toBe('password');
  });

  it('ignores a stale clipboard completion after reset', async () => {
    const descriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

    let finish: (() => void) | undefined;

    const pending = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const result = jasmine.createSpy('copyResult');

    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => pending } });
    fixture.componentRef.setInput('value', 'Example reference');
    fixture.componentRef.setInput('copyable', true);
    component.copyResult.subscribe(result);
    await fixture.whenStable();

    try {
      const copy = component.copyValue();

      component.reset();
      finish?.();
      await copy;
      await fixture.whenStable();
      expect(result).not.toHaveBeenCalled();
      expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toBe('');
      expect(component.value()).toBe('Example reference');
    } finally {
      if (descriptor) Object.defineProperty(navigator, 'clipboard', descriptor);
      else Reflect.deleteProperty(navigator, 'clipboard');
    }
  });

  it('preserves native date/time bounds and browser step defaults', async () => {
    for (const [type, min, max] of [
      ['date', '2026-01-01', '2026-12-31'],
      ['time', '09:00', '17:00'],
      ['datetime-local', '2026-01-01T09:00', '2026-12-31T17:00']
    ]) {
      fixture.componentRef.setInput('type', type);
      fixture.componentRef.setInput('min', min);
      fixture.componentRef.setInput('max', max);
      await fixture.whenStable();

      const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');

      expect(editor.min).toBe(min);
      expect(editor.max).toBe(max);
      expect(editor.hasAttribute('step')).toBeFalse();
    }
  });

  it('switches native type before binding a value that the previous type would sanitize', async () => {
    fixture.componentRef.setInput('type', 'date');
    fixture.componentRef.setInput('value', '2026-12-10');
    await fixture.whenStable();
    fixture.componentRef.setInput('type', 'email');
    fixture.componentRef.setInput('value', 'bad address');
    fixture.componentRef.setInput('errorPolicy', 'always');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input').value).toBe('bad address');
    expect(component.showError()).toBeTrue();
  });

  it('disables correction for structured types and permits explicit overrides', async () => {
    for (const type of ['email', 'tel', 'url', 'password']) {
      fixture.componentRef.setInput('type', type);
      await fixture.whenStable();

      const editor: HTMLInputElement = fixture.nativeElement.querySelector('input');

      expect(editor.spellcheck).toBeFalse();
      expect(editor.getAttribute('autocapitalize')).toBe('none');
      expect(editor.getAttribute('autocorrect')).toBe('off');
    }

    fixture.componentRef.setInput('spellcheck', true);
    fixture.componentRef.setInput('autocapitalize', 'words');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('input').spellcheck).toBeTrue();
    expect(fixture.nativeElement.querySelector('input').getAttribute('autocapitalize')).toBe('words');
  });

  it('checks every pattern without mutating stateful expressions, including textarea input', async () => {
    const expression = /abc/g;

    expression.lastIndex = 2;
    fixture.componentRef.setInput('pattern', [expression, /\d/]);
    fixture.componentRef.setInput('value', 'abc');
    fixture.componentRef.setInput('errorPolicy', 'always');
    await fixture.whenStable();
    expect(component.showError()).toBeTrue();
    expect(expression.lastIndex).toBe(2);
    fixture.componentRef.setInput('multiline', true);
    fixture.componentRef.setInput('value', 'abc1');
    await fixture.whenStable();
    expect(component.showError()).toBeFalse();
    expect(fixture.nativeElement.querySelector('textarea').validity.valid).toBeTrue();
  });

  it('reports email validity without rewriting case or whitespace and supports multiple addresses', async () => {
    fixture.componentRef.setInput('type', 'email');
    fixture.componentRef.setInput('value', 'person@example.com,other@example.com');
    fixture.componentRef.setInput('errorPolicy', 'always');
    await fixture.whenStable();
    expect(component.showError()).toBeTrue();
    fixture.componentRef.setInput('multiple', true);
    await fixture.whenStable();
    expect(component.showError()).toBeFalse();
    expect(component.value()).toBe('person@example.com,other@example.com');
  });

  it('steps on the native grid and defers spinner commits until blur or submit', async () => {
    const host = TestBed.createComponent(InputFieldTestHost);

    await host.whenStable();

    const root: HTMLElement = host.nativeElement;
    const blur: HTMLInputElement = root.querySelector('#blur-number') as HTMLInputElement;
    const submit: HTMLInputElement = root.querySelector('#submit-number') as HTMLInputElement;
    const spin = (editor: HTMLInputElement) => {
      const button = editor.closest('bx-input-field')?.querySelectorAll('button')[1];

      button?.click();
    };

    spin(blur);
    await host.whenStable();
    expect(blur.value).toBe('0.7');
    expect(host.componentInstance.blurNumber.value).toBe(0.3);
    blur.dispatchEvent(new FocusEvent('blur'));
    await host.whenStable();
    expect(host.componentInstance.blurNumber.value).toBe(0.7);
    spin(submit);
    await host.whenStable();
    expect(submit.value).toBe('2');
    submit.dispatchEvent(new FocusEvent('blur'));
    await host.whenStable();
    expect(host.componentInstance.submitNumber.value).toBe(1);
    root.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await host.whenStable();
    expect(host.componentInstance.submitNumber.value).toBe(2);
    host.destroy();
  });

  it('keeps signal, reactive and template-driven bindings working and focuses the editor before adornment actions', async () => {
    const host = TestBed.createComponent(InputFieldTestHost);

    await host.whenStable();

    const root: HTMLElement = host.nativeElement;

    for (const id of ['reactive-email', 'template-value', 'signal-email']) {
      const editor: HTMLInputElement = root.querySelector(`#${id}`) as HTMLInputElement;

      editor.value = id === 'template-value' ? 'changed' : 'hello@example.com';
      editor.dispatchEvent(new Event('input'));
    }

    await host.whenStable();
    expect(host.componentInstance.reactiveEmail.value).toBe('hello@example.com');
    expect(host.componentInstance.templateValue).toBe('changed');
    expect(host.componentInstance.accountModel().email).toBe('hello@example.com');

    const projected = root.querySelector('#projected') as HTMLInputElement;
    const instance = host.debugElement
      .queryAll(By.directive(InputField))
      .map((child) => child.componentInstance as InputField)
      .find((child) => child.id() === 'projected');

    instance?.focus();
    expect(projected.ownerDocument.activeElement).toBe(projected);
    expect(root.querySelector('button[bxPrefix]')?.hasAttribute('aria-invalid')).toBeFalse();
    host.destroy();
  });
});
