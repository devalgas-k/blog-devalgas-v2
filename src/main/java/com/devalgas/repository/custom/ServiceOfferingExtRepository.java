package com.devalgas.repository.custom;

import com.devalgas.domain.ServiceOffering;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Read queries on {@link ServiceOffering} for the public site.
 */
@Repository
public interface ServiceOfferingExtRepository extends JpaRepository<ServiceOffering, Long> {
    List<ServiceOffering> findByActiveTrueOrderByDisplayOrderAscTitleAsc();
}
