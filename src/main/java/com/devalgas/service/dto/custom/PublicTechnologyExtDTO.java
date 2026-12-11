package com.devalgas.service.dto.custom;

import com.devalgas.domain.enumeration.TechnologyCategory;

/**
 * Public view of a technology.
 */
public record PublicTechnologyExtDTO(Long id, String name, TechnologyCategory category, String logoPath, String websiteUrl) {}
