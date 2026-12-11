package com.devalgas.service.dto.custom;

import com.devalgas.domain.enumeration.ProjectStatus;
import java.time.LocalDate;
import java.util.List;

/**
 * Public view of a project, with its sanitized HTML content.
 */
public record PublicProjectExtDTO(
    Long id,
    String title,
    String slug,
    String summary,
    String contentHtml,
    String coverPath,
    String demoUrl,
    String sourceCodeUrl,
    ProjectStatus status,
    boolean featured,
    LocalDate startDate,
    LocalDate endDate,
    List<PublicTechnologyExtDTO> technologies
) {}
