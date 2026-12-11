package com.devalgas.service.dto.custom;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

/**
 * Token received from a newsletter e-mail link.
 */
public record NewsletterTokenExtDTO(@NotNull UUID token) {}
