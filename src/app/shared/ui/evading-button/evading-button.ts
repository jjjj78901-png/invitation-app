import { Component, Input, Output, EventEmitter, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evading-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './evading-button.html',
  styleUrls: ['./evading-button.scss']
})
export class EvadingButton {
  @Input() text = '';
  @Output() evasionAttempt = new EventEmitter<number>();
  
  attempts = 0;
  
  @ViewChild('btnElement') btnElement!: ElementRef<HTMLButtonElement>;

  // Positions
  posX = 0;
  posY = 0;

  @HostListener('mouseenter')
  onMouseHover() {
    this.evade();
  }

  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    event.preventDefault(); // Prevent accidental tap
    this.evade();
  }

  evade() {
    this.attempts++;
    this.evasionAttempt.emit(this.attempts);
    
    // Calculate new position
    const offset = 100; // minimum move distance
    const maxMove = 200; // maximum move distance
    
    let moveX = (Math.random() * maxMove + offset) * (Math.random() > 0.5 ? 1 : -1);
    let moveY = (Math.random() * maxMove + offset) * (Math.random() > 0.5 ? 1 : -1);
    
    // Calculate boundaries (approximate based on window size to keep it simple but safe)
    const btn = this.btnElement.nativeElement;
    const rect = btn.getBoundingClientRect();
    const padding = 20;
    
    // Prevent moving outside viewport
    if (rect.left + moveX < padding) moveX = Math.abs(moveX);
    if (rect.right + moveX > window.innerWidth - padding) moveX = -Math.abs(moveX);
    if (rect.top + moveY < padding) moveY = Math.abs(moveY);
    if (rect.bottom + moveY > window.innerHeight - padding) moveY = -Math.abs(moveY);

    this.posX += moveX;
    this.posY += moveY;
  }
}
