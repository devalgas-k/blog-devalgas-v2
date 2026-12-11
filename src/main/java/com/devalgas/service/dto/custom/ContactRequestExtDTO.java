package com.devalgas.service.dto.custom;

import com.devalgas.domain.enumeration.ContactSubject;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/**
 * Message sent from the public contact form. {@code website} is a honeypot field that humans leave empty.
 */
public record ContactRequestExtDTO(
    @NotBlank @Size(min = 2, max = 150) String name,
    @NotBlank @Size(max = 254) @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$") String email,
    @NotNull ContactSubject subject,
    @NotBlank @Size(min = 20, max = 5000) String message,
    @AssertTrue boolean consent,
    @Size(max = 200) String website
) {}
