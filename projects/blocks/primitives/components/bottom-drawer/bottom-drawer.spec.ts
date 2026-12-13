import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BxA11yService } from '@filip.mazev/blocks/core';

import { BottomDrawer } from './bottom-drawer';

describe('BottomDrawer lifecycle', () => {
  let fixture: ComponentFixture<BottomDrawer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [BottomDrawer] }).compileComponents();
    fixture = TestBed.createComponent(BottomDrawer);
    fixture.componentRef.setInput('embedded', true);
    fixture.componentRef.setInput('modal', false);
    fixture.componentRef.setInput('animationDuration', 30);
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
  });

  it('retains embedded content during exit and supports reopening before removal', async () => {
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bx-drawer')).not.toBeNull();
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    await new Promise<void>((resolve) => setTimeout(resolve, 60));
    expect(fixture.nativeElement.querySelector('.bx-drawer')).not.toBeNull();
  });

  it('finishes every exit beyond the entire surface height before removal', async () => {
    const surface: HTMLElement = fixture.nativeElement.querySelector('.bx-drawer');
    const height = surface.getBoundingClientRect().height;

    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    await fixture.componentInstance.whenClosed();
    expect(parseFloat(surface.style.getPropertyValue('--bx-drawer-offset'))).toBeGreaterThanOrEqual(height);
  });

  it('uses the full visual viewport for full size and respects an explicit height cap', async () => {
    fixture.destroy();
    fixture = TestBed.createComponent(BottomDrawer);
    fixture.componentRef.setInput('embedded', true);
    fixture.componentRef.setInput('modal', false);
    fixture.componentRef.setInput('size', 'full');
    fixture.componentRef.setInput('open', true);
    await fixture.whenStable();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    const surface: HTMLElement = fixture.nativeElement.querySelector('.bx-drawer');

    expect(surface.getBoundingClientRect().height).toBeCloseTo(Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight), 0);
    fixture.componentRef.setInput('maxHeight', '240px');
    await fixture.whenStable();
    expect(surface.getBoundingClientRect().height).toBeLessThanOrEqual(240);
    expect(fixture.nativeElement.querySelector('.bx-drawer-resize')).toBeNull();
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();
    await fixture.componentInstance.whenClosed();
    expect(parseFloat(surface.style.getPropertyValue('--bx-drawer-offset'))).toBeCloseTo(241, 0);
  });

  it('deduplicates pending guards and restores an enabled drawer after rejection', async () => {
    let resolveGuard: ((value: boolean) => void) | undefined;

    const guard = jasmine.createSpy('guard').and.callFake(
      () =>
        new Promise<boolean>((resolve) => {
          resolveGuard = resolve;
        })
    );
    const canceled = jasmine.createSpy('canceled');

    fixture.componentRef.setInput('closeGuard', guard);
    fixture.componentInstance.closeCancelled.subscribe(canceled);
    fixture.componentInstance.close();
    fixture.componentInstance.close();
    await Promise.resolve();
    expect(guard).toHaveBeenCalledTimes(1);
    resolveGuard?.(false);
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBeTrue();
    expect(canceled).toHaveBeenCalledTimes(1);
  });

  it('does not close when an asynchronous guard completes after destruction', async () => {
    let resolveGuard: ((value: boolean) => void) | undefined;

    const closed = jasmine.createSpy('closed');

    fixture.componentRef.setInput(
      'closeGuard',
      () =>
        new Promise<boolean>((resolve) => {
          resolveGuard = resolve;
        })
    );
    fixture.componentInstance.closed.subscribe(closed);
    fixture.componentInstance.close();
    await Promise.resolve();
    fixture.destroy();
    resolveGuard?.(true);
    await Promise.resolve();
    expect(closed).not.toHaveBeenCalled();
  });

  it('removes transition duration on a live reduced-motion preference', async () => {
    TestBed.inject(BxA11yService).setReducedMotion(true);
    await fixture.whenStable();

    const surface: HTMLElement = fixture.nativeElement.querySelector('.bx-drawer');

    expect(surface.style.getPropertyValue('--bx-drawer-duration')).toBe('0ms');
  });
});
