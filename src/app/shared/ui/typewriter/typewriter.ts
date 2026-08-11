import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppConfig } from '../../../config/app.config';
import { Subject, timer, of } from 'rxjs';
import { concatMap, delay, takeUntil, tap } from 'rxjs/operators';

@Component({
  selector: 'app-typewriter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './typewriter.html',
  styleUrls: ['./typewriter.scss']
})
export class Typewriter implements OnInit, OnDestroy {
  @Input() textLines: string[] = [];
  @Output() finished = new EventEmitter<void>();

  displayedLines: string[] = [];
  currentLine = '';
  isFinished = false;

  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.startTyping();
  }

  startTyping() {
    const speed = AppConfig.typingSpeed;
    const pause = AppConfig.typingPause;
    
    let lineIndex = 0;

    // A recursive-like approach using RxJS to type characters
    const typeLine = (line: string) => {
      let charIndex = 0;
      this.currentLine = '';
      
      const sub = timer(0, speed).pipe(
        takeUntil(this.destroy$)
      ).subscribe(() => {
        if (charIndex < line.length) {
          this.currentLine += line.charAt(charIndex);
          charIndex++;
        } else {
          sub.unsubscribe();
          this.displayedLines.push(this.currentLine);
          this.currentLine = '';
          lineIndex++;
          
          if (lineIndex < this.textLines.length) {
            setTimeout(() => typeLine(this.textLines[lineIndex]), pause);
          } else {
            this.isFinished = true;
            this.finished.emit();
          }
        }
      });
    };

    if (this.textLines.length > 0) {
      typeLine(this.textLines[0]);
    } else {
      this.finished.emit();
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
