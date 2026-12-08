package com.chubb.claims.dto;

import com.chubb.claims.model.ClaimType;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record CreateClaimRequest(@NotBlank String claimantName, @Email @NotBlank String email, @NotNull ClaimType type,
		@NotBlank String description, @NotBlank String market,
		@NotNull @DecimalMin("0.01") BigDecimal estimatedAmount) {
}
