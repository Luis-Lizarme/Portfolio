import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../../directives/fade-in.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  templateUrl: './skills.component.html'
})
export class SkillsComponent {}
