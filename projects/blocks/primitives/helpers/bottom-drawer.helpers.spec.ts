import { resolveDrawerRelease } from './bottom-drawer.helpers';

describe('bottom drawer release', () => {
  it('expands and collapses one step on slow releases', () => {
    expect(resolveDrawerRelease([300, 600, 900], 300, 410, 0)).toBe(600);
    expect(resolveDrawerRelease([300, 600, 900], 900, 790, 0)).toBe(600);
    expect(resolveDrawerRelease([300, 600, 900], 900, 850, -1600, {}, false)).toBe(600);
  });

  it('allows downward flings from any detent while preserving guards, pauses and reversals', () => {
    expect(resolveDrawerRelease([300, 600, 900], 900, 850, -1600)).toBe(0);
    expect(resolveDrawerRelease([300, 900], 900, 820, -600, {}, true, 4000)).toBe(0);
    expect(resolveDrawerRelease([300, 900], 900, 820, -600)).toBe(300);
    expect(resolveDrawerRelease([300, 900], 900, 820, 0, {}, true, 4000)).toBe(900);
    expect(resolveDrawerRelease([300, 900], 900, 180, 120)).toBe(900);
    expect(resolveDrawerRelease([300, 900], 900, 180, 0)).toBe(0);
  });

  it('dismisses from the lowest detent with deliberate distance or downward momentum', () => {
    expect(resolveDrawerRelease([800], 800, 700, 0)).toBe(0);
    expect(resolveDrawerRelease([300, 900], 300, 285, -900)).toBe(0);
    expect(resolveDrawerRelease([300, 900], 300, 190, 0)).toBe(0);
    expect(resolveDrawerRelease([300, 900], 300, 285, 0)).toBe(300);
    expect(resolveDrawerRelease([300, 900], 300, 190, 100)).toBe(300);
  });

  it('honors separate expansion, collapse and dismissal thresholds', () => {
    expect(resolveDrawerRelease([300, 600], 300, 410, 0, { expansionThreshold: 0.8 })).toBe(300);
    expect(resolveDrawerRelease([300, 600], 600, 490, 0, { collapseThreshold: 0.8 })).toBe(600);
    expect(resolveDrawerRelease([600], 600, 450, 0, { dismissalThreshold: 0.5 })).toBe(600);
  });

  it('allows deliberate distance dismissal for a drawer shorter than the pixel floor', () => {
    expect(resolveDrawerRelease([80], 80, 30, 0)).toBe(0);
    expect(resolveDrawerRelease([80], 80, 60, 0)).toBe(80);
  });

  it('bounds fling projection and respects a fixed-height drawer', () => {
    expect(resolveDrawerRelease([300, 600, 900], 300, 305, 3000)).toBe(600);
    expect(resolveDrawerRelease([300], 300, 450, 2000)).toBe(300);
  });
});
