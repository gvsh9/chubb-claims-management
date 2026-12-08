package com.chubb.claims.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record DecisionRequest(@NotNull @DecimalMin("0.00") BigDecimal assessedAmount, @NotBlank String reason) {
}
