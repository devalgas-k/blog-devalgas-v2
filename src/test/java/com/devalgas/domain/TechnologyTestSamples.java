package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class TechnologyTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + 2 * Short.MAX_VALUE);

    public static Technology getTechnologySample1() {
        return new Technology().id(1L).name("name1").logoPath("logoPath1").websiteUrl("websiteUrl1").displayOrder(1);
    }

    public static Technology getTechnologySample2() {
        return new Technology().id(2L).name("name2").logoPath("logoPath2").websiteUrl("websiteUrl2").displayOrder(2);
    }

    public static Technology getTechnologyRandomSampleGenerator() {
        return new Technology()
            .id(longCount.incrementAndGet())
            .name(UUID.randomUUID().toString())
            .logoPath(UUID.randomUUID().toString())
            .websiteUrl(UUID.randomUUID().toString())
            .displayOrder(intCount.incrementAndGet());
    }
}
