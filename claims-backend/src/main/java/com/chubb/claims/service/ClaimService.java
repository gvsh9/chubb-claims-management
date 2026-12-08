package com.chubb.claims.service;

import com.chubb.claims.dto.*;
import com.chubb.claims.model.*;
import com.chubb.claims.repository.ClaimRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.math.BigDecimal;

@Service
public class ClaimService {
	private final ClaimRepository repo;

	public ClaimService(ClaimRepository repo) {
		this.repo = repo;
	}

	public List<Claim> all() {
		return repo.findAllByOrderByCreatedAtDesc();
	}

	public Claim get(Long id) {
		return repo.findById(id).orElseThrow(() -> new NoSuchElementException("Claim not found: " + id));
	}

	public Claim byReference(String ref) {
		return repo.findByReference(ref).orElseThrow(() -> new NoSuchElementException("Claim not found: " + ref));
	}

	public List<Claim> byEmail(String email) {
		return repo.findByEmailIgnoreCaseOrderByCreatedAtDesc(email);
	}

	@Transactional
	public Claim create(CreateClaimRequest r) {
		Claim c = new Claim();
		c.setReference("CHB-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
		c.setClaimantName(r.claimantName());
		c.setEmail(r.email());
		c.setType(r.type());
		c.setDescription(r.description());
		c.setMarket(r.market());
		c.setEstimatedAmount(r.estimatedAmount());
		c.setStatus(ClaimStatus.SUBMITTED);
		return repo.save(c);
	}

	@Transactional
	public Claim assign(Long id, String officer) {
		Claim c = get(id);
		c.setAssignedOfficer(officer);
		if (c.getStatus() == ClaimStatus.SUBMITTED)
			c.setStatus(ClaimStatus.UNDER_REVIEW);
		return c;
	}

	@Transactional
	public Claim requestInfo(Long id, String message) {
		Claim c = get(id);
		c.setAdditionalInfoRequest(message);
		c.setStatus(ClaimStatus.ADDITIONAL_INFO_REQUIRED);
		return c;
	}

	@Transactional
	public Claim submitInfo(Long id, String message) {
		Claim c = get(id);
		c.setDescription(c.getDescription() + "\n\nClaimant additional information: " + message);
		c.setAdditionalInfoRequest(null);
		c.setStatus(ClaimStatus.UNDER_REVIEW);
		return c;
	}

	@Transactional
	public Claim decide(Long id, boolean approve, DecisionRequest r) {
		Claim c = get(id);
		c.setAssessedAmount(r.assessedAmount());
		c.setDecisionReason(r.reason());
		c.setStatus(approve ? ClaimStatus.APPROVED : ClaimStatus.REJECTED);
		return c;
	}

	@Transactional
	public Claim settle(Long id) {
		Claim c = get(id);
		if (c.getStatus() != ClaimStatus.APPROVED)
			throw new IllegalStateException("Only approved claims can be settled");
		c.setStatus(ClaimStatus.SETTLED);
		return c;
	}

	public Map<String, Object> dashboard() {
		List<Claim> cs = all();
		long pending = cs.stream()
				.filter(c -> List
						.of(ClaimStatus.SUBMITTED, ClaimStatus.UNDER_REVIEW, ClaimStatus.ADDITIONAL_INFO_REQUIRED)
						.contains(c.getStatus()))
				.count();
		BigDecimal exposure = cs.stream()
				.filter(c -> List
						.of(ClaimStatus.SUBMITTED, ClaimStatus.UNDER_REVIEW, ClaimStatus.ADDITIONAL_INFO_REQUIRED)
						.contains(c.getStatus()))
				.map(c -> c.getAssessedAmount() != null ? c.getAssessedAmount() : c.getEstimatedAmount())
				.reduce(BigDecimal.ZERO, BigDecimal::add);
		Map<String, Object> m = new LinkedHashMap<>();
		m.put("totalClaims", cs.size());
		m.put("pendingClaims", pending);
		m.put("approvedClaims", cs.stream().filter(c -> c.getStatus() == ClaimStatus.APPROVED).count());
		m.put("rejectedClaims", cs.stream().filter(c -> c.getStatus() == ClaimStatus.REJECTED).count());
		m.put("settledClaims", cs.stream().filter(c -> c.getStatus() == ClaimStatus.SETTLED).count());
		m.put("outstandingExposure", exposure);
		return m;
	}
}
