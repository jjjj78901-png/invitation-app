import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GlassCard } from '../../shared/ui/glass-card/glass-card';
import { Button } from '../../shared/ui/button/button';
import { AppConfig } from '../../config/app.config';
import { trigger, transition, style, animate, keyframes } from '@angular/animations';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-celebration',
  standalone: true,
  imports: [CommonModule, GlassCard, Button],
  templateUrl: './celebration.html',
  styleUrls: ['./celebration.scss'],
  animations: [
    trigger('zoomShake', [
      transition(':enter', [
        animate('0.6s cubic-bezier(.36,.07,.19,.97)', keyframes([
          style({ transform: 'scale(0.8) translate3d(0, 0, 0)', offset: 0 }),
          style({ transform: 'scale(1.05) translate3d(-2px, 0, 0)', offset: 0.1 }),
          style({ transform: 'scale(1.05) translate3d(2px, 0, 0)', offset: 0.2 }),
          style({ transform: 'scale(1.05) translate3d(-2px, 0, 0)', offset: 0.3 }),
          style({ transform: 'scale(1.05) translate3d(2px, 0, 0)', offset: 0.4 }),
          style({ transform: 'scale(1.05) translate3d(-2px, 0, 0)', offset: 0.5 }),
          style({ transform: 'scale(1) translate3d(0, 0, 0)', offset: 1 })
        ]))
      ])
    ]),
    trigger('fadeInDelayed', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s 1s ease-out', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class Celebration implements OnInit {
  title = AppConfig.texts.successTitle;
  subtitle = AppConfig.texts.successSubtitle;

  constructor(private router: Router) {}

  ngOnInit() {
    this.fireConfetti();
  }

  fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4757', '#ff6b81', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4757', '#ff6b81', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }

  continueToPlanning() {
    this.router.navigate(['/planning']);
  }
}
