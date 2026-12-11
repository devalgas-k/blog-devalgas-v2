package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class ProjectTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + 2 * Short.MAX_VALUE);

    public static Project getProjectSample1() {
        return new Project()
            .id(1L)
            .title("title1")
            .slug("slug1")
            .summary("summary1")
            .coverPath("coverPath1")
            .demoUrl("demoUrl1")
            .sourceCodeUrl("sourceCodeUrl1")
            .displayOrder(1);
    }

    public static Project getProjectSample2() {
        return new Project()
            .id(2L)
            .title("title2")
            .slug("slug2")
            .summary("summary2")
            .coverPath("coverPath2")
            .demoUrl("demoUrl2")
            .sourceCodeUrl("sourceCodeUrl2")
            .displayOrder(2);
    }

    public static Project getProjectRandomSampleGenerator() {
        return new Project()
            .id(longCount.incrementAndGet())
            .title(UUID.randomUUID().toString())
            .slug(UUID.randomUUID().toString())
            .summary(UUID.randomUUID().toString())
            .coverPath(UUID.randomUUID().toString())
            .demoUrl(UUID.randomUUID().toString())
            .sourceCodeUrl(UUID.randomUUID().toString())
            .displayOrder(intCount.incrementAndGet());
    }
}
