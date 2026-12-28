import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FACTS, PROJECTS, ROLES, SKILLS } from './content';
import { Mockup } from './mockup';

@Component({
  selector: 'app-root',
  imports: [Mockup],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  protected readonly facts = FACTS;
  protected readonly projects = PROJECTS;
  protected readonly skills = SKILLS;
  protected readonly roles = ROLES;
}
