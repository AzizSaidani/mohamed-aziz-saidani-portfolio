import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MockupKind } from './content';

/** Simple drawings of app screens. They are not screenshots of real products. */
@Component({
  selector: 'app-mockup',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  templateUrl: './mockup.html',
  styleUrl: './mockup.css',
})
export class Mockup {
  readonly kind = input.required<MockupKind>();

  protected readonly clients = [
    { initials: 'LM', name: 'Lina Morel', status: 'Active', tone: 'good' },
    { initials: 'TB', name: 'Tom Berger', status: 'To call', tone: 'warm' },
    { initials: 'SK', name: 'Sara Klein', status: 'Active', tone: 'good' },
    { initials: 'NJ', name: 'Noah Jansen', status: 'New', tone: 'cool' },
  ];

  protected readonly notifications = [
    { title: 'Contract signed', time: '2 min', unread: true },
    { title: 'Payment received', time: '18 min', unread: true },
    { title: 'New message', time: '1 h', unread: false },
    { title: 'Report ready', time: '3 h', unread: false },
  ];
}
