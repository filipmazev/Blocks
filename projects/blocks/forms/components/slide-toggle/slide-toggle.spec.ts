import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BxA11yService } from '@filip.mazev/blocks/core';

import { SlideToggle } from './slide-toggle';

describe('SlideToggle', () => {
  let component: SlideToggle;
  let fixture: ComponentFixture<SlideToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideToggle]
    }).compileComponents();

    fixture = TestBed.createComponent(SlideToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('snaps to the current checked state when reduced motion interrupts a spring', async () => {
    fixture.componentRef.setInput('checked', true);
    await fixture.whenStable();
    TestBed.inject(BxA11yService).setReducedMotion(true);
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const track = root.querySelector<HTMLElement>('.bx-slide-toggle-track');
    const thumb = track?.querySelector<HTMLElement>('.bx-slide-toggle-thumb');

    expect(root.querySelector<HTMLInputElement>('input')?.checked).toBeTrue();
    expect(track?.style.getPropertyValue('--bx-toggle-position')).toBe('1');
    expect(thumb && getComputedStyle(thumb).scale).toBe('none');
  });

  it('retains disabled and readonly contracts while programmatic changes update the thumb', async () => {
    fixture.componentRef.setInput('readOnly', true);
    fixture.componentRef.setInput('checked', true);
    TestBed.inject(BxA11yService).setReducedMotion(true);
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const input = root.querySelector<HTMLInputElement>('input');

    input?.click();
    await fixture.whenStable();
    expect(component.checked()).toBeTrue();
    expect(root.querySelector<HTMLElement>('.bx-slide-toggle-track')?.style.getPropertyValue('--bx-toggle-position')).toBe('1');
    expect(input?.disabled).toBeFalse();
  });

  it('previews a drag, rolls back lost capture, and commits on release only once', async () => {
    TestBed.inject(BxA11yService).setReducedMotion(true);
    await fixture.whenStable();

    const root: HTMLElement = fixture.nativeElement;
    const input = root.querySelector<HTMLInputElement>('input');
    const track = root.querySelector<HTMLElement>('.bx-slide-toggle-track');
    const thumb = track?.querySelector<HTMLElement>('.bx-slide-toggle-thumb');

    if (!input || !track || !thumb) throw new Error('The native switch and its thumb must render.');

    const capture = spyOn(thumb, 'setPointerCapture');
    const position = (): number => Number(track.style.getPropertyValue('--bx-toggle-position'));
    const pointer = (type: string, clientX: number): void => {
      thumb.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 1, clientX }));
    };

    pointer('pointerdown', 10);
    pointer('pointermove', 28);
    expect(capture).toHaveBeenCalledWith(1);
    expect(position()).toBe(1);
    expect(input.checked).toBeFalse();

    pointer('lostpointercapture', 28);
    expect(position()).toBe(0);
    expect(component.checked()).toBeFalse();

    pointer('pointerdown', 10);
    pointer('pointermove', 28);
    pointer('pointerup', 28);
    thumb.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
    await fixture.whenStable();

    expect(input.checked).toBeTrue();
    expect(component.checked()).toBeTrue();
    expect(position()).toBe(1);
  });
});
