package com.devalgas.repository;

import com.devalgas.domain.NewsletterSubscription;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the NewsletterSubscription entity.
 */
@SuppressWarnings("unused")
@Repository
public interface NewsletterSubscriptionRepository extends JpaRepository<NewsletterSubscription, Long> {}
