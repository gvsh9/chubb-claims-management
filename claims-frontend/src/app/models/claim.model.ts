export type ClaimType = 'MOTOR' | 'PROPERTY';
export type UserRole = 'CLAIMANT' | 'OFFICER';

export interface Claim {
  id: number;
  reference: string;
  claimantName: string;
  email: string;
  type: ClaimType;
  description: string;
  market: string;
  estimatedAmount: number;
  assessedAmount: number | null;
  status: string;
  assignedOfficer: string | null;
  additionalInfoRequest: string | null;
  decisionReason: string | null;
  createdAt: string;
}

export interface Dashboard {
  totalClaims: number;
  pendingClaims: number;
  approvedClaims: number;
  rejectedClaims: number;
  settledClaims: number;
  outstandingExposure: number;
}

export interface ClaimForm {
  claimantName: string;
  email: string;
  type: ClaimType;
  market: string;
  estimatedAmount: number | null;
  description: string;
}
