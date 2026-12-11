package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class CookieConsentTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);

    public static CookieConsent getCookieConsentSample1() {
        return new CookieConsent().id(1L).visitorKey("visitorKey1").policyVersion("policyVersion1");
    }

    public static CookieConsent getCookieConsentSample2() {
        return new CookieConsent().id(2L).visitorKey("visitorKey2").policyVersion("policyVersion2");
    }

    public static CookieConsent getCookieConsentRandomSampleGenerator() {
        return new CookieConsent()
            .id(longCount.incrementAndGet())
            .visitorKey(UUID.randomUUID().toString())
            .policyVersion(UUID.randomUUID().toString());
    }
}
