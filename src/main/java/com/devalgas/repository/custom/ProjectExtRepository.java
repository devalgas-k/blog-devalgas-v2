package com.devalgas.repository.custom;

import com.devalgas.domain.Project;
import com.devalgas.domain.enumeration.ProjectStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Read queries on {@link Project} for the public site.
 */
@Repository
public interface ProjectExtRepository extends JpaRepository<Project, Long> {
    @Query(
        "select distinct project from Project project left join fetch project.technologieses " +
            "where project.status <> :excluded order by project.featured desc, project.displayOrder asc, project.title asc"
    )
    List<Project> findAllVisibleWithTechnologies(@Param("excluded") ProjectStatus excluded);
}
