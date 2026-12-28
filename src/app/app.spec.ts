import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROJECTS } from './content';

describe('App', () => {
  it('shows every project and a working email link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.project').length).toBe(PROJECTS.length);
    expect(page.querySelector('.email a')?.getAttribute('href')).toBe(
      'mailto:mohamedazizsaidanidev@gmail.com',
    );
  });
});
