import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert-message.component.html'
})
export class AlertMessageComponent {
  @Input() message = '';
  @Input() isError = false;
  @Output() dismiss = new EventEmitter<void>();
}
