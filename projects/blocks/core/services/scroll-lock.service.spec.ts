import { TestBed } from '@angular/core/testing';

import { ScrollLockService } from './scroll-lock.service';

describe('ScrollLockService', () => {
  let service: ScrollLockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScrollLockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('freezes origin ancestors while keeping an independently mounted popup scrollable', () => {
    const container = document.createElement('div');
    const trigger = document.createElement('button');
    const content = document.createElement('div');
    const popup = document.createElement('div');
    const popupContent = document.createElement('div');

    container.style.cssText = 'height: 100px; overflow: auto';
    content.style.height = '500px';

    popup.style.cssText = 'height: 100px; overflow: auto';
    popupContent.style.height = '500px';
    popup.append(popupContent);
    container.append(trigger, content);
    document.body.append(container, popup);
    container.scrollTop = 80;

    try {
      service.disableScroll('popup', { origin: trigger });
      container.scrollTop = 160;
      container.dispatchEvent(new Event('scroll'));

      expect(container.scrollTop).toBe(80);

      popup.scrollTop = 40;
      popup.dispatchEvent(new Event('scroll'));

      expect(popup.scrollTop).toBe(40);

      service.enableScroll('popup');
      container.scrollTop = 160;
      container.dispatchEvent(new Event('scroll'));

      expect(container.scrollTop).toBe(160);
    } finally {
      service.enableScroll('popup');
      container.remove();
      popup.remove();
    }
  });

  it('releases a nested popup ancestor without unlocking the remaining owner', () => {
    const outer = document.createElement('div');
    const inner = document.createElement('div');
    const trigger = document.createElement('button');
    const content = document.createElement('div');

    outer.style.cssText = 'height: 100px; overflow: auto';
    inner.style.cssText = 'height: 200px; overflow: auto';
    content.style.height = '500px';
    inner.append(trigger, content);
    outer.append(inner);
    document.body.append(outer);

    try {
      service.disableScroll('outer', { origin: inner });
      service.disableScroll('inner', { origin: trigger });
      service.enableScroll('inner');
      inner.scrollTop = 40;
      inner.dispatchEvent(new Event('scroll'));
      outer.scrollTop = 40;
      outer.dispatchEvent(new Event('scroll'));

      expect(inner.scrollTop).toBe(40);
      expect(outer.scrollTop).toBe(0);
      expect(service.isScrollDisabled()).toBeTrue();
    } finally {
      service.enableScroll('inner');
      service.enableScroll('outer');
      outer.remove();
    }

    expect(service.isScrollDisabled()).toBeFalse();
  });
});
