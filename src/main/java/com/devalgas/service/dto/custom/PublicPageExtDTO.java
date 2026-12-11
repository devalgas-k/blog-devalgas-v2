package com.devalgas.service.dto.custom;

import java.util.List;
import org.springframework.data.domain.Page;

/**
 * A page of public results.
 */
public record PublicPageExtDTO<T>(List<T> content, int page, int size, long totalElements, int totalPages) {
    public static <T> PublicPageExtDTO<T> of(Page<?> source, List<T> content) {
        return new PublicPageExtDTO<>(content, source.getNumber(), source.getSize(), source.getTotalElements(), source.getTotalPages());
    }
}
