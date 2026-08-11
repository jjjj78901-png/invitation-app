import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glass-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './glass-card.html',
  styleUrls: ['./glass-card.scss']
})
export class GlassCard {
  @Input() title?: string;
  @Input() selected = false;
  @Input() hoverable = false;
  
  @Output() cardClick = new EventEmitter<void>();

  onClick() {
    this.cardClick.emit();
  }
}
