package com.devalgas.service.custom;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.Test;

class RateLimiterExtTest {

    private final AtomicReference<Instant> now = new AtomicReference<>(Instant.parse("2026-12-11T10:00:00Z"));

    private final Clock clock = new Clock() {
        @Override
        public ZoneOffset getZone() {
            return ZoneOffset.UTC;
        }

        @Override
        public Clock withZone(java.time.ZoneId zone) {
            return this;
        }

        @Override
        public Instant instant() {
            return now.get();
        }
    };

    @Test
    void blocksAfterTheLimitAndReleasesAfterTheWindow() {
        RateLimiterExt limiter = new RateLimiterExt(2, Duration.ofMinutes(10), clock);

        assertThat(limiter.tryAcquire("1.1.1.1")).isTrue();
        assertThat(limiter.tryAcquire("1.1.1.1")).isTrue();
        assertThat(limiter.tryAcquire("1.1.1.1")).isFalse();
        assertThat(limiter.tryAcquire("2.2.2.2")).isTrue();

        now.set(now.get().plus(Duration.ofMinutes(10)));
        assertThat(limiter.tryAcquire("1.1.1.1")).isTrue();
    }
}
