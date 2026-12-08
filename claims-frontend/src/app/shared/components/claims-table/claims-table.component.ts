import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Claim, UserRole } from '../../../models/claim.model';

@Component({
  selector: 'app-claims-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './claims-table.component.html'
})
export class ClaimsTableComponent {
  @Input() claims: Claim[] = [];
  @Input({ required: true }) role!: UserRole;
  @Output() selectClaim = new EventEmitter<Claim>();
  search = '';

  get filteredClaims(): Claim[] {
    const term = this.search.toLowerCase();
    return this.claims.filter(c => `${c.reference} ${c.claimantName} ${c.email}`.toLowerCase().includes(term));
  }

  pretty(status: string): string {
    return status.replaceAll('_', ' ').toLowerCase().replace(/\b\w/g, value => value.toUpperCase());
  }
}
