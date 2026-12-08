import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClaimForm } from '../../../models/claim.model';

@Component({
  selector: 'app-submit-claim',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './submit-claim.component.html'
})
export class SubmitClaimComponent {
  @Input() visible = false;
  @Input({ required: true }) form!: ClaimForm;
  @Input() busy = false;
  @Output() submit = new EventEmitter<void>();
}
