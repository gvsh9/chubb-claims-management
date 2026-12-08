import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Claim, ClaimForm, Dashboard } from '../../models/claim.model';

@Injectable({ providedIn: 'root' })
export class ClaimService {
  private readonly http = inject(HttpClient);
  private readonly api = 'http://localhost:8080/api';

  getClaims(): Observable<Claim[]> {
    return this.http.get<Claim[]>(`${this.api}/claims`);
  }

  getMyClaims(email: string): Observable<Claim[]> {
    return this.http.get<Claim[]>(`${this.api}/claims/mine`, { params: { email } });
  }

  getDashboard(): Observable<Dashboard> {
    return this.http.get<Dashboard>(`${this.api}/dashboard`);
  }

  createClaim(payload: ClaimForm): Observable<Claim> {
    return this.http.post<Claim>(`${this.api}/claims`, payload);
  }

  assignClaim(id: number): Observable<Claim> {
    return this.http.put<Claim>(`${this.api}/claims/${id}/assign?officer=Demo%20Officer`, {});
  }

  requestInformation(id: number, message: string): Observable<Claim> {
    return this.http.post<Claim>(`${this.api}/claims/${id}/request-info`, { message });
  }

  submitAdditionalInformation(id: number, message: string): Observable<Claim> {
    return this.http.post<Claim>(`${this.api}/claims/${id}/additional-info`, { message });
  }

  decideClaim(id: number, approve: boolean, assessedAmount: number, reason: string): Observable<Claim> {
    const decision = approve ? 'approve' : 'reject';
    return this.http.post<Claim>(
      `${this.api}/claims/${id}/decision/${decision}`,
      { assessedAmount, reason }
    );
  }

  settleClaim(id: number): Observable<Claim> {
    return this.http.post<Claim>(`${this.api}/claims/${id}/settle`, {});
  }
}
