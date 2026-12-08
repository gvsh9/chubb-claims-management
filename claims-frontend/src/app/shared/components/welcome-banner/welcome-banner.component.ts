import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRole } from '../../../models/claim.model';

@Component({
  selector: 'app-welcome-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome-banner.component.html'
})
export class WelcomeBannerComponent {
  @Input({ required: true }) role!: UserRole;
  @Input() showForm = false;
  @Output() toggleForm = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();
}
