import { TestBed } from '@angular/core/testing';
import { ReadDemo, RECORD_COUNT, StrategyId } from './read-demo';

describe('ReadDemo', () => {
  const cases: [StrategyId, number][] = [
    ['everything', RECORD_COUNT],
    ['page', 25],
    ['index', 2],
  ];

  it.each(cases)('marks as many records as it reports for "%s"', async (id, reads) => {
    const fixture = TestBed.createComponent(ReadDemo);
    fixture.componentInstance.select(id);
    await fixture.whenStable();
    const demo = fixture.nativeElement as HTMLElement;

    expect(demo.querySelectorAll('.records .read').length).toBe(reads);
    expect(demo.querySelector('.result strong')?.textContent).toContain(`${reads} reads`);
  });
});
