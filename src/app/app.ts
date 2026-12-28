import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS, ROLES, SKILLS } from './content';
import { ReadDemo } from './read-demo';

@Component({
  selector: 'app-root',
  imports: [ReadDemo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  protected readonly projects = PROJECTS;
  protected readonly roles = ROLES;
  protected readonly skills = SKILLS;
}
