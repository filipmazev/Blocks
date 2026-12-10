import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';

import { Icon } from '@filip.mazev/blocks/icons';

import { INavigationTreeGroup } from '@navigation/interfaces/inavigation-tree-group.interface';
import { NavigationStateService } from '@navigation/services/navigation-state.service';
import { NAVIGATION_CONFIG } from '@navigation/tokens/navigation-config.token';

import { SideNav } from './side-nav';

describe('SideNav active route scope', () => {
  let fixture: ComponentFixture<SideNav>;
  let router: Router;
  let state: NavigationStateService;
  let groups: INavigationTreeGroup[];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SideNav],
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideLocationMocks(),
        { provide: NAVIGATION_CONFIG, useValue: { sideNav: { mobile: false } } }
      ]
    });
    router = TestBed.inject(Router);
    groups = [
      {
        id: 'workspace',
        title: 'Workspace',
        items: [
          {
            id: 'projects',
            route: '/projects',
            label: 'Projects',
            visible: true,
            children: [
              {
                id: 'design',
                route: '/design',
                label: 'Design',
                visible: true,
                children: [{ id: 'tokens', route: '/tokens', label: 'Tokens', visible: true }]
              }
            ]
          },
          { id: 'home', route: '/home', label: 'Home', visible: true }
        ]
      }
    ];
  });

  afterEach(() => fixture?.destroy());

  it('applies shared and live instance icon colors while retaining explicit per-icon colors', async () => {
    const defaults = TestBed.inject(NAVIGATION_CONFIG);

    defaults.sideNav = { ...defaults.sideNav, itemIconColor: 'accent' };
    groups[0].items[1].icon = { name: 'house', color: 'text-danger' };
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    await fixture.whenStable();

    const projectIcon = fixture.debugElement.query(By.css('[data-nav-id="projects"] .bx-nav-icon')).componentInstance as Icon;
    const homeIcon = fixture.debugElement.query(By.css('[data-nav-id="home"] .bx-nav-icon')).componentInstance as Icon;

    expect(projectIcon.color()).toBe('accent');
    expect(homeIcon.color()).toBe('text-danger');
    fixture.componentRef.setInput('config', { itemIconColor: { light: 'primary', dark: 'text-success' } });
    await fixture.whenStable();
    expect(projectIcon.color()).toEqual({ light: 'primary', dark: 'text-success' });
    expect(homeIcon.color()).toBe('text-danger');
  });

  it('reveals a deeply nested active item when mounted after initial navigation without taking focus', async () => {
    await router.navigateByUrl('/tokens?theme=dark#palette');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    fixture.componentRef.setInput('config', { mobile: false });
    state = fixture.debugElement.injector.get(NavigationStateService);

    const focused = document.activeElement;

    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    expect(fixture.nativeElement.querySelector('.bx-nav-link[aria-current="page"]')?.textContent).toContain('Tokens');
    expect(document.activeElement).toBe(focused);
    expect(fixture.nativeElement.querySelector('.bx-nav-level-items.is-animated')).toBeNull();
  });

  it('renders the requested nested scope immediately before initial routing or guards finish, without placeholders or sliding', async () => {
    let resolveGuard: ((allowed: boolean) => void) | undefined;
    let enteredGuard: (() => void) | undefined;

    const guardEntered = new Promise<void>((resolve) => {
      enteredGuard = resolve;
    });

    router.resetConfig([
      {
        path: 'tokens',
        canActivate: [
          () =>
            new Promise<boolean>((resolve) => {
              resolveGuard = resolve;
              enteredGuard?.();
            })
        ],
        children: []
      }
    ]);
    TestBed.inject(Location).go('/tokens;mode=edit?theme=dark#palette');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bx-nav-link[aria-current="page"]')?.textContent).toContain('Tokens');
    expect(fixture.nativeElement.querySelector('.bx-side-nav-scroll')).toBeNull();
    expect(fixture.nativeElement.querySelector('bx-skeleton')).toBeNull();

    const navigation = router.navigateByUrl('/tokens');

    await guardEntered;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.bx-nav-link[aria-current="page"]')?.textContent).toContain('Tokens');
    resolveGuard?.(true);
    await navigation;
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.bx-nav-link[aria-current="page"]')?.textContent).toContain('Tokens');
    expect(fixture.nativeElement.querySelector('.bx-nav-level-items.is-animated')).toBeNull();
  });

  it('discards the requested startup scope if initial navigation is denied', async () => {
    router.resetConfig([{ path: 'tokens', canActivate: [() => false], children: [] }]);
    TestBed.inject(Location).go('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    expect(await router.navigateByUrl('/tokens')).toBeFalse();
    await fixture.whenStable();
    expect(state.path()).toEqual([]);
    expect(state.activeItem()).toBeUndefined();
  });

  it('reveals navigation that finishes after mount and returns to the root for a root item', async () => {
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    await router.navigateByUrl('/tokens');
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    await router.navigateByUrl('/home');
    await fixture.whenStable();
    expect(state.path()).toEqual([]);
  });

  it('waits for delayed groups and detects a changed ancestry for the same active item', async () => {
    await router.navigateByUrl('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', []);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    expect(state.path()).toEqual([]);
    fixture.componentRef.setInput('groups', groups);
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    fixture.componentRef.setInput('groups', [{ ...groups[0], items: groups[0].items[0].children }]);
    await fixture.whenStable();
    expect(state.path()).toEqual(['design']);
  });

  it('preserves manual browsing across presentation, label and query-only route changes', async () => {
    await router.navigateByUrl('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    state.back();
    fixture.componentRef.setInput('config', { side: 'right' });
    fixture.componentRef.setInput(
      'groups',
      groups.map((group) => ({ ...group, title: 'Translated workspace' }))
    );
    await router.navigateByUrl('/tokens?theme=light');
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects']);
  });

  it('supports shared opt-out, explicit instance override and live enablement', async () => {
    const defaults = TestBed.inject(NAVIGATION_CONFIG);

    defaults.sideNav = { ...defaults.sideNav, autoRevealActiveItem: false };
    await router.navigateByUrl('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    expect(state.path()).toEqual([]);
    fixture.componentRef.setInput('config', { autoRevealActiveItem: true });
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    fixture.componentRef.setInput('config', { autoRevealActiveItem: false });
    await fixture.whenStable();
    await router.navigateByUrl('/home');
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
  });

  it('preserves the compact preference and restores the active branch when expanded', async () => {
    await router.navigateByUrl('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    fixture.componentRef.setInput('config', { collapsed: true, mobile: false });
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    expect(fixture.componentInstance.isCollapsed()).toBeTrue();
    expect(state.path()).toEqual(['projects', 'design']);
    fixture.componentInstance.toggleCollapsed();
    await fixture.whenStable();
    expect(fixture.componentInstance.isCollapsed()).toBeFalse();
    expect(fixture.nativeElement.querySelector('.bx-nav-link[aria-current="page"]')?.textContent).toContain('Tokens');
  });

  it('ignores canceled navigation and keeps a mobile drawer closed while restoring its scope', async () => {
    router.resetConfig([
      { path: 'denied', canActivate: [() => false], children: [] },
      { path: '**', children: [] }
    ]);
    await router.navigateByUrl('/tokens');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    fixture.componentRef.setInput('config', { mobile: true });
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    expect(fixture.componentInstance.mobileOpen()).toBeFalse();
    expect(await router.navigateByUrl('/denied')).toBeFalse();
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
    expect(state.activeItem()?.id).toBe('tokens');
    expect(fixture.componentInstance.mobileOpen()).toBeFalse();
  });

  it('keeps search and its browsing restoration authoritative', async () => {
    await router.navigateByUrl('/home');
    fixture = TestBed.createComponent(SideNav);
    fixture.componentRef.setInput('groups', groups);
    state = fixture.debugElement.injector.get(NavigationStateService);
    await fixture.whenStable();
    fixture.componentInstance.search('tokens');
    await router.navigateByUrl('/tokens');
    await fixture.whenStable();
    expect(fixture.componentInstance.query()).toBe('tokens');
    expect(state.path()).toEqual([]);
    state.select(state.searchResult().entries[0].item);
    fixture.componentInstance.search('');
    await fixture.whenStable();
    expect(state.path()).toEqual(['projects', 'design']);
  });
});
