package com.devalgas.service.dto.custom;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * Newsletter subscription request.
 */
public record NewsletterSubscribeExtDTO(
    @NotBlank @Size(max = 254) @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$") String email,
    @AssertTrue boolean consent
) {}
