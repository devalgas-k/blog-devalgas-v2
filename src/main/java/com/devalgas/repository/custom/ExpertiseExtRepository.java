package com.devalgas.repository.custom;

import com.devalgas.domain.Expertise;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Read queries on {@link Expertise} for the public site.
 */
@Repository
public interface ExpertiseExtRepository extends JpaRepository<Expertise, Long> {
    List<Expertise> findByActiveTrueOrderByDisplayOrderAscTitleAsc();
}
