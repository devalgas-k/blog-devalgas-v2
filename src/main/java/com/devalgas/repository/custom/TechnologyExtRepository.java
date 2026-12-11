package com.devalgas.repository.custom;

import com.devalgas.domain.Technology;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Read queries on {@link Technology} for the public site.
 */
@Repository
public interface TechnologyExtRepository extends JpaRepository<Technology, Long> {
    List<Technology> findByActiveTrueOrderByDisplayOrderAscNameAsc();
}
