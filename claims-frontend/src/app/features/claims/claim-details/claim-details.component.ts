import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Claim, UserRole } from '../../../models/claim.model';

@Component({
  selector: 'app-claim-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './claim-details.component.html'
})
export class ClaimDetailsComponent {
  @Input() claim: Claim | null = null;
  @Input({ required: true }) role!: UserRole;
  @Output() close = new EventEmitter<void>();
  @Output() assign = new EventEmitter<void>();
  @Output() requestInfo = new EventEmitter<void>();
  @Output() decide = new EventEmitter<boolean>();
  @Output() settle = new EventEmitter<void>();
  @Output() submitInfo = new EventEmitter<string>();
  additionalInfo = '';
}
