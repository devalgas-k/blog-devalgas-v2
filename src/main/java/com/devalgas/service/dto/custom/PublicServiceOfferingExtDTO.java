package com.devalgas.service.dto.custom;

import com.devalgas.domain.enumeration.ServiceType;
import java.math.BigDecimal;

/**
 * Public view of a service offering.
 */
public record PublicServiceOfferingExtDTO(
    Long id,
    String title,
    String slug,
    ServiceType type,
    String description,
    BigDecimal priceFrom,
    String currency,
    String priceLabel
) {}
