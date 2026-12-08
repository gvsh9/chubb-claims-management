import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { AppHeaderComponent } from './shared/components/app-header/app-header.component';
import { WelcomeBannerComponent } from './shared/components/welcome-banner/welcome-banner.component';
import { AlertMessageComponent } from './shared/components/alert-message/alert-message.component';
import { ClaimsTableComponent } from './shared/components/claims-table/claims-table.component';
import { DashboardStatsComponent } from './features/officer/dashboard-stats/dashboard-stats.component';
import { SubmitClaimComponent } from './features/claimant/submit-claim/submit-claim.component';
import { ClaimLookupComponent } from './features/claimant/claim-lookup/claim-lookup.component';
import { ClaimDetailsComponent } from './features/claims/claim-details/claim-details.component';
import { Claim, ClaimForm, Dashboard, UserRole } from './models/claim.model';
import { ClaimService } from './core/services/claim.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, AppHeaderComponent, WelcomeBannerComponent, AlertMessageComponent,
    ClaimsTableComponent, DashboardStatsComponent, SubmitClaimComponent,
    ClaimLookupComponent, ClaimDetailsComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private readonly claimsApi = inject(ClaimService);
  private submittingClaim = false;

  role: UserRole = 'OFFICER';
  claims: Claim[] = [];
  dashboard: Dashboard | null = null;
  selected: Claim | null = null;
  showForm = false;
  busy = false;
  claimantLookup = '';
  message = '';
  isError = false;

  form: ClaimForm = this.emptyForm();

  ngOnInit(): void {
    this.refresh();
  }

  changeRole(role: UserRole): void {
    this.role = role;
    this.refresh();
  }

  refresh(): void {
    this.selected = null;
    if (this.role === 'OFFICER') {
      this.claimsApi.getClaims().subscribe({
        next: claims => this.claims = claims,
        error: error => this.fail(error)
      });
      this.claimsApi.getDashboard().subscribe({
        next: dashboard => this.dashboard = dashboard,
        error: error => this.fail(error)
      });
    } else {
      this.claims = [];
    }
  }

  loadMine(email: string): void {
    this.claimantLookup = email;
    if (!email.trim()) return;
    this.claimsApi.getMyClaims(email).subscribe({
      next: claims => this.claims = claims,
      error: error => this.fail(error)
    });
  }

  createClaim(): void {
    // Set the guard synchronously before making the HTTP request.
    // This prevents a second submit event from creating another record.
    if (this.submittingClaim) {
      console.warn('Duplicate claim submission blocked.');
      return;
    }

    this.submittingClaim = true;
    this.busy = true;

    const submittedEmail = this.form.email;

    this.claimsApi.createClaim(this.form).subscribe({
      next: claim => {
        this.message = `Claim submitted successfully. Your reference is ${claim.reference}`;
        this.isError = false;
        this.showForm = false;
        this.form = this.emptyForm();
        this.claimantLookup = submittedEmail;

        // Release the guard after the server confirms creation.
        this.submittingClaim = false;
        this.busy = false;

        // This is a GET request only; it does not create another claim.
        this.loadMine(submittedEmail);
      },
      error: error => {
        this.submittingClaim = false;
        this.busy = false;
        this.fail(error);
      }
    });
  }

  assign(claim: Claim): void {
    this.claimsApi.assignClaim(claim.id).subscribe({
      next: value => this.updated(value, 'Claim assigned.'),
      error: error => this.fail(error)
    });
  }

  requestInfo(claim: Claim): void {
    const message = prompt('What additional information is required?');
    if (!message) return;
    this.claimsApi.requestInformation(claim.id, message).subscribe({
      next: value => this.updated(value, 'Information request sent.'),
      error: error => this.fail(error)
    });
  }

  submitInfo(claim: Claim, message: string): void {
    if (!message.trim()) return;
    this.claimsApi.submitAdditionalInformation(claim.id, message).subscribe({
      next: value => {
        this.updated(value, 'Additional information submitted.');
        this.selected = value;
      },
      error: error => this.fail(error)
    });
  }

  decide(claim: Claim, approve: boolean): void {
    const amount = Number(prompt('Enter assessed amount (MYR):', String(claim.estimatedAmount)));
    if (!Number.isFinite(amount) || amount < 0) return;
    const reason = prompt('Enter decision reason:');
    if (!reason?.trim()) return;
    this.claimsApi.decideClaim(claim.id, approve, amount, reason).subscribe({
      next: value => this.updated(value, `Claim ${approve ? 'approved' : 'rejected'}.`),
      error: error => this.fail(error)
    });
  }

  settle(claim: Claim): void {
    this.claimsApi.settleClaim(claim.id).subscribe({
      next: value => this.updated(value, 'Claim marked as settled.'),
      error: error => this.fail(error)
    });
  }

  // private updated(_claim: Claim, message: string): void {
  //   this.message = message;
  //   this.isError = false;
  //   this.refresh();
  // }

  private updated(claim: Claim, message: string): void {
    this.message = message;
    this.isError = false;

    this.selected = claim;

    if (this.role === 'OFFICER') {
      this.claimsApi.getClaims().subscribe({
        next: claims => {
          this.claims = claims;
          this.selected = claims.find(c => c.id === claim.id) ?? claim;
        },
        error: error => this.fail(error)
      });

      this.claimsApi.getDashboard().subscribe({
        next: dashboard => this.dashboard = dashboard,
        error: error => this.fail(error)
      });
    }
  }

  private fail(error: HttpErrorResponse): void {
    this.message = error?.error?.error || error?.error?.message ||
      'Unable to complete the request. Check that the backend is running.';
    this.isError = true;
  }

  private emptyForm(): ClaimForm {
    return {
      claimantName: '', email: '', type: 'MOTOR', market: 'Malaysia',
      estimatedAmount: null, description: ''
    };
  }
}
