import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';

import { GlassCard } from '../../shared/ui/glass-card/glass-card';
import { Button } from '../../shared/ui/button/button';
import { AppConfig } from '../../config/app.config';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-planning',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    GlassCard, 
    Button,
    MatDatepickerModule,
    MatInputModule,
    MatFormFieldModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './planning.html',
  styleUrls: ['./planning.scss'],
  animations: [
    trigger('slideUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class Planning {
  datePrompt = AppConfig.texts.dateSelectionPrompt;
  planPrompt = AppConfig.texts.planSelectionPrompt;
  plans = AppConfig.texts.plans;
  
  selectedDate: Date | null = null;
  selectedPlanId: string | null = null;
  customPlanText = '';

  constructor(private router: Router) {}

  selectPlan(id: string) {
    this.selectedPlanId = id;
  }

  canContinue(): boolean {
    if (!this.selectedDate) return false;
    if (!this.selectedPlanId) return false;
    if (this.selectedPlanId === 'other' && this.customPlanText.trim().length === 0) return false;
    return true;
  }

  continueToSummary() {
    if (this.canContinue()) {
      // In a real app we'd save this to a state service here
      // We'll pass it via state or query params for simplicity, or just save it in localStorage
      const data = {
        date: this.selectedDate?.toISOString(),
        planId: this.selectedPlanId,
        customText: this.customPlanText
      };
      localStorage.setItem('invitation_data', JSON.stringify(data));
      this.router.navigate(['/summary']);
    }
  }
}
