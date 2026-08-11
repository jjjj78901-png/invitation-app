import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Button } from '../../shared/ui/button/button';
import { EvadingButton } from '../../shared/ui/evading-button/evading-button';
import { AppConfig } from '../../config/app.config';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-proposal',
  standalone: true,
  imports: [CommonModule, Button, EvadingButton],
  templateUrl: './proposal.html',
  styleUrls: ['./proposal.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class Proposal {
  question = AppConfig.texts.intro[AppConfig.texts.intro.length - 1]; // Last line of intro
  yesText = AppConfig.texts.yesButton;
  noText = AppConfig.texts.noButton;
  
  currentNoMessage = '';
  private noMessages = AppConfig.texts.noButtonMessages;

  constructor(private router: Router) {}

  onYesClicked() {
    this.router.navigate(['/celebration']);
  }

  onNoEvaded(attempts: number) {
    // Show a random funny message when they try to click No
    const index = Math.floor(Math.random() * this.noMessages.length);
    this.currentNoMessage = this.noMessages[index];
    
    // Optional: add a specific message for many attempts
    if (attempts > 5 && attempts % 3 === 0) {
      this.currentNoMessage = `Intento número ${attempts}... ¡Ríndete! ❤️`;
    }
  }
}
