package com.chubb.claims.dto;

import jakarta.validation.constraints.NotBlank;

public record InfoRequest(@NotBlank String message) {
}
