import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

export type StrategyId = 'everything' | 'page' | 'index';

interface Strategy {
  readonly id: StrategyId;
  readonly label: string;
  readonly reads: number;
  readonly explanation: string;
}

export const RECORD_COUNT = 600;

const STRATEGIES: readonly Strategy[] = [
  {
    id: 'everything',
    label: 'Load every client',
    reads: RECORD_COUNT,
    explanation:
      'Simple to write and fine with ten clients. The cost grows with every client added.',
  },
  {
    id: 'page',
    label: 'Load one page',
    reads: 25,
    explanation:
      'The screen shows 25 rows, so it asks for 25 records. The next page waits for a scroll.',
  },
  {
    id: 'index',
    label: 'Search an index',
    reads: 2,
    explanation:
      'One small summary record holds the names. Only the client you open is read in full.',
  },
];

/** Positions of the summary record and of the client that gets opened. */
const INDEX_READS: ReadonlySet<number> = new Set([0, 287]);

@Component({
  selector: 'app-read-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset>
      <legend>Open a client list. How many of its {{ total }} records should it read?</legend>
      <div class="options">
        @for (option of strategies; track option.id) {
          <label>
            <input
              type="radio"
              name="strategy"
              [value]="option.id"
              [checked]="option.id === selected().id"
              (change)="select(option.id)"
            />
            <span>{{ option.label }}</span>
          </label>
        }
      </div>
    </fieldset>

    <div class="records" aria-hidden="true">
      @for (index of records; track index) {
        <i [class.read]="isRead(index)"></i>
      }
    </div>

    <p class="result" aria-live="polite">
      <strong>{{ selected().reads }} reads</strong>
      <span>{{ selected().explanation }}</span>
    </p>
  `,
  styleUrl: './read-demo.css',
})
export class ReadDemo {
  protected readonly total = RECORD_COUNT;
  protected readonly strategies = STRATEGIES;
  protected readonly records = Array.from({ length: RECORD_COUNT }, (_, index) => index);

  private readonly selectedId = signal<StrategyId>('everything');
  readonly selected = computed(() => STRATEGIES.find((s) => s.id === this.selectedId())!);

  select(id: StrategyId): void {
    this.selectedId.set(id);
  }

  isRead(index: number): boolean {
    const { id, reads } = this.selected();
    return id === 'index' ? INDEX_READS.has(index) : index < reads;
  }
}
