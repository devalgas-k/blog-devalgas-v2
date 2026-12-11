package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class NewsletterSubscriptionTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static NewsletterSubscription getNewsletterSubscriptionSample1() {
        return new NewsletterSubscription()
            .id(1L)
            .email("email1")
            .confirmationToken(UUID.fromString("23d8dc04-a48b-45d9-a01d-4b728f0ad4aa"))
            .unsubscribeToken(UUID.fromString("23d8dc04-a48b-45d9-a01d-4b728f0ad4aa"));
    }

    public static NewsletterSubscription getNewsletterSubscriptionSample2() {
        return new NewsletterSubscription()
            .id(2L)
            .email("email2")
            .confirmationToken(UUID.fromString("ad79f240-3727-46c3-b89f-2cf6ebd74367"))
            .unsubscribeToken(UUID.fromString("ad79f240-3727-46c3-b89f-2cf6ebd74367"));
    }

    public static NewsletterSubscription getNewsletterSubscriptionRandomSampleGenerator() {
        return new NewsletterSubscription()
            .id(longCount.incrementAndGet())
            .email(UUID.randomUUID().toString())
            .confirmationToken(UUID.randomUUID())
            .unsubscribeToken(UUID.randomUUID());
    }
}
