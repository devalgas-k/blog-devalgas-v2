package com.devalgas.repository.custom;

import com.devalgas.domain.NewsletterSubscription;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Queries on {@link NewsletterSubscription} for the public subscription flow.
 */
@Repository
public interface NewsletterSubscriptionExtRepository extends JpaRepository<NewsletterSubscription, Long> {
    Optional<NewsletterSubscription> findOneByEmailIgnoreCase(String email);

    Optional<NewsletterSubscription> findOneByConfirmationToken(UUID confirmationToken);

    Optional<NewsletterSubscription> findOneByUnsubscribeToken(UUID unsubscribeToken);
}
