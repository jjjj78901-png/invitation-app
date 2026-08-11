import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Typewriter } from '../../shared/ui/typewriter/typewriter';
import { AppConfig } from '../../config/app.config';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule, Typewriter],
  templateUrl: './intro.html',
  styleUrls: ['./intro.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class Intro {
  introLines = AppConfig.texts.intro;

  constructor(private router: Router) {}

  onTypewriterFinished() {
    // Wait a brief moment after typing is done, then navigate to proposal
    setTimeout(() => {
      this.router.navigate(['/proposal']);
    }, 2000);
  }
}
