package com.chubb.claims.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "claims")
public class Claim {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable = false, unique = true)
	private String reference;
	@Column(nullable = false)
	private String claimantName;
	@Column(nullable = false)
	private String email;
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private ClaimType type;
	@Column(nullable = false, length = 2000)
	private String description;
	@Column(nullable = false)
	private String market;
	@Column(nullable = false, precision = 14, scale = 2)
	private BigDecimal estimatedAmount;
	@Column(precision = 14, scale = 2)
	private BigDecimal assessedAmount;
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private ClaimStatus status;
	private String assignedOfficer;
	private String additionalInfoRequest;
	private String decisionReason;
	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;

	@PrePersist
	void onCreate() {
		createdAt = LocalDateTime.now();
		updatedAt = createdAt;
	}

	@PreUpdate
	void onUpdate() {
		updatedAt = LocalDateTime.now();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long v) {
		id = v;
	}

	public String getReference() {
		return reference;
	}

	public void setReference(String v) {
		reference = v;
	}

	public String getClaimantName() {
		return claimantName;
	}

	public void setClaimantName(String v) {
		claimantName = v;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String v) {
		email = v;
	}

	public ClaimType getType() {
		return type;
	}

	public void setType(ClaimType v) {
		type = v;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String v) {
		description = v;
	}

	public String getMarket() {
		return market;
	}

	public void setMarket(String v) {
		market = v;
	}

	public BigDecimal getEstimatedAmount() {
		return estimatedAmount;
	}

	public void setEstimatedAmount(BigDecimal v) {
		estimatedAmount = v;
	}

	public BigDecimal getAssessedAmount() {
		return assessedAmount;
	}

	public void setAssessedAmount(BigDecimal v) {
		assessedAmount = v;
	}

	public ClaimStatus getStatus() {
		return status;
	}

	public void setStatus(ClaimStatus v) {
		status = v;
	}

	public String getAssignedOfficer() {
		return assignedOfficer;
	}

	public void setAssignedOfficer(String v) {
		assignedOfficer = v;
	}

	public String getAdditionalInfoRequest() {
		return additionalInfoRequest;
	}

	public void setAdditionalInfoRequest(String v) {
		additionalInfoRequest = v;
	}

	public String getDecisionReason() {
		return decisionReason;
	}

	public void setDecisionReason(String v) {
		decisionReason = v;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}
}
