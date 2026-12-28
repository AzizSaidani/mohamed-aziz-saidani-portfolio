import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { MockupKind, PROJECTS } from './content';
import { Mockup } from './mockup';

describe('App', () => {
  it('shows every project with a picture', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.project').length).toBe(PROJECTS.length);
    expect(page.querySelectorAll('.project .window, .project .phone').length).toBe(PROJECTS.length);
  });

  it('links to a section that exists from every menu item', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const targets = [...page.querySelectorAll('nav a')].map((link) => link.getAttribute('href')!);

    expect(targets.length).toBe(4);
    for (const target of targets) {
      expect(page.querySelector(target)).not.toBeNull();
    }
  });

  it('has a working email link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a[href^="mailto:"]');

    expect(link?.getAttribute('href')).toBe('mailto:mohamedazizsaidanidev@gmail.com');
  });
});

describe('Mockup', () => {
  const kinds: MockupKind[] = ['clients', 'inbox', 'notifications', 'identity', 'signature'];

  it.each(kinds)('draws "%s" and hides it from screen readers', async (kind) => {
    const fixture = TestBed.createComponent(Mockup);
    fixture.componentRef.setInput('kind', kind);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.children.length).toBe(1);
    expect(host.getAttribute('aria-hidden')).toBe('true');
  });
});
