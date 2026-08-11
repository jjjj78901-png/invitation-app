import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { GlassCard } from '../../shared/ui/glass-card/glass-card';
import { Button } from '../../shared/ui/button/button';
import { AppConfig } from '../../config/app.config';
import { trigger, transition, style, animate } from '@angular/animations';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule, GlassCard, Button],
  templateUrl: './summary.html',
  styleUrls: ['./summary.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class Summary implements OnInit {
  title = AppConfig.texts.finalConfirmationTitle;
  message = AppConfig.texts.finalConfirmationMessage;
  confirmText = AppConfig.texts.confirmButton;
  
  dateStr = '';
  planName = '';
  customText = '';
  rawData: any;

  isConfirming = false;
  isConfirmed = false;
  hasError = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const dataStr = localStorage.getItem('invitation_data');
    if (dataStr) {
      this.rawData = JSON.parse(dataStr);
      if (this.rawData.date) {
        const d = new Date(this.rawData.date);
        this.dateStr = d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      }
      if (this.rawData.planId) {
        const plan = AppConfig.texts.plans.find(p => p.id === this.rawData.planId);
        this.planName = plan ? `${plan.icon} ${plan.label}` : '';
      }
      if (this.rawData.customText) {
        this.customText = this.rawData.customText;
      }
    }
  }

  async confirmAppointment() {
    this.isConfirming = true;
    this.hasError = false;
    
    const payload = {
      date: this.rawData?.date,
      activity: this.rawData?.planId || 'unknown',
      customActivity: this.customText || undefined,
      device: navigator.userAgent
    };
    
    try {
      await firstValueFrom(
        this.http.post('http://localhost:3000/api/invitations', payload)
      );
      this.isConfirmed = true;
    } catch (error) {
      console.error('Error saving invitation:', error);
      this.hasError = true;
    } finally {
      this.isConfirming = false;
    }
  }
}
