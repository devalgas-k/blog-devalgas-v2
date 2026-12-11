package com.devalgas.service.dto.custom;

import com.devalgas.domain.enumeration.CookieConsentAction;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Cookie consent choice made by a visitor.
 */
public record CookieConsentRequestExtDTO(
    @NotBlank @Size(max = 128) String visitorKey,
    @NotBlank @Size(max = 30) String policyVersion,
    boolean analytics,
    @NotNull CookieConsentAction action
) {}
