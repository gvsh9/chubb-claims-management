package com.chubb.claims.repository;

import com.chubb.claims.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
	Optional<Claim> findByReference(String reference);

	List<Claim> findByEmailIgnoreCaseOrderByCreatedAtDesc(String email);

	List<Claim> findAllByOrderByCreatedAtDesc();
}
