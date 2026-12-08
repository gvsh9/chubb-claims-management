package com.chubb.claims.config;

import com.chubb.claims.dto.CreateClaimRequest;
import com.chubb.claims.model.ClaimType;
import com.chubb.claims.service.ClaimService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;

@Configuration
public class DataInitializer {
	@Bean
	CommandLineRunner seed(ClaimService s) {
		return args -> {
			if (s.all().isEmpty()) {
				s.create(new CreateClaimRequest("Aarav Kumar", "aarav@example.com", ClaimType.MOTOR,
						"Rear-end collision at a traffic signal. No injuries reported.", "Malaysia",
						new BigDecimal("8500.00")));
				s.create(new CreateClaimRequest("Mei Ling Tan", "mei@example.com", ClaimType.PROPERTY,
						"Water damage to kitchen ceiling after heavy rain.", "Singapore", new BigDecimal("12500.00")));
				s.create(new CreateClaimRequest("Daniel Wong", "daniel@example.com", ClaimType.MOTOR,
						"Windscreen cracked by road debris.", "Hong Kong", new BigDecimal("1800.00")));
			}
		};
	}
}
