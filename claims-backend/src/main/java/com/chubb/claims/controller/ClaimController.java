package com.chubb.claims.controller;

import com.chubb.claims.dto.*;
import com.chubb.claims.model.Claim;
import com.chubb.claims.service.ClaimService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class ClaimController {
	private final ClaimService service;

	public ClaimController(ClaimService s) {
		service = s;
	}

	@GetMapping("/claims")
	public List<Claim> all() {
		return service.all();
	}

	@GetMapping("/claims/{id}")
	public Claim get(@PathVariable Long id) {
		return service.get(id);
	}

	@GetMapping("/claims/reference/{ref}")
	public Claim byRef(@PathVariable String ref) {
		return service.byReference(ref);
	}

	@GetMapping("/claims/mine")
	public List<Claim> mine(@RequestParam String email) {
		return service.byEmail(email);
	}

	@PostMapping("/claims")
	public ResponseEntity<Claim> create(@Valid @RequestBody CreateClaimRequest r) {
		return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r));
	}

	@PutMapping("/claims/{id}/assign")
	public Claim assign(@PathVariable Long id, @RequestParam(defaultValue = "Claims Officer") String officer) {
		return service.assign(id, officer);
	}

	@PostMapping("/claims/{id}/request-info")
	public Claim requestInfo(@PathVariable Long id, @Valid @RequestBody InfoRequest r) {
		return service.requestInfo(id, r.message());
	}

	@PostMapping("/claims/{id}/additional-info")
	public Claim submitInfo(@PathVariable Long id, @Valid @RequestBody InfoRequest r) {
		return service.submitInfo(id, r.message());
	}

	@PostMapping("/claims/{id}/decision/approve")
	public Claim approve(@PathVariable Long id, @Valid @RequestBody DecisionRequest r) {
		return service.decide(id, true, r);
	}

	@PostMapping("/claims/{id}/decision/reject")
	public Claim reject(@PathVariable Long id, @Valid @RequestBody DecisionRequest r) {
		return service.decide(id, false, r);
	}

	@PostMapping("/claims/{id}/settle")
	public Claim settle(@PathVariable Long id) {
		return service.settle(id);
	}

	@GetMapping("/dashboard")
	public Map<String, Object> dashboard() {
		return service.dashboard();
	}
}
