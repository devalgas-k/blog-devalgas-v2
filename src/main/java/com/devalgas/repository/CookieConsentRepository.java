package com.devalgas.repository;

import com.devalgas.domain.CookieConsent;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the CookieConsent entity.
 */
@SuppressWarnings("unused")
@Repository
public interface CookieConsentRepository extends JpaRepository<CookieConsent, Long> {}
