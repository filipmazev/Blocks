import { lightingVisibility } from './lighting-visibility.helpers';

describe('lighting path visibility', () => {
  let receiver: HTMLDivElement;
  let source: HTMLButtonElement;
  let background: HTMLDivElement;
  let cover: HTMLDivElement | undefined;

  beforeEach(() => {
    background = document.createElement('div');
    receiver = document.createElement('div');
    source = document.createElement('button');
    background.style.cssText = 'position:fixed;left:20px;top:20px;width:160px;height:160px;background:red;z-index:1000';
    receiver.style.cssText = 'position:fixed;left:20px;top:20px;width:160px;height:160px;background:white;z-index:1001';
    source.style.cssText = 'position:absolute;left:20px;top:20px;width:60px;height:60px';
    receiver.append(source);
    document.body.append(background, receiver);
  });

  afterEach(() => {
    cover?.remove();
    cover = undefined;
    receiver.remove();
    background.remove();
  });

  it('does not let paint behind a receiver block light from its own descendant', () => {
    const stacks = spyOn(document, 'elementsFromPoint').and.callThrough();

    expect(lightingVisibility(document, window).pathTransmission(source, receiver, 60, 60)).toBe(1);
    expect(stacks).not.toHaveBeenCalled();
  });

  it('retains attenuation from an unrelated translucent surface in front', () => {
    cover = document.createElement('div');
    cover.style.cssText = 'position:fixed;left:20px;top:20px;width:160px;height:160px;background:white;opacity:0.5;z-index:1002';
    document.body.append(cover);

    expect(lightingVisibility(document, window).pathTransmission(source, receiver, 60, 60)).toBe(0.5);
  });

  it('ignores unrelated paint behind the receiver after a transparent input backdrop', () => {
    cover = document.createElement('div');
    cover.style.cssText = 'position:fixed;left:20px;top:20px;width:160px;height:160px;background:transparent;z-index:1002';
    document.body.append(cover);

    expect(lightingVisibility(document, window).pathTransmission(source, receiver, 60, 60)).toBe(1);
  });
});
