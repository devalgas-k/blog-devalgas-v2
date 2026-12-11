package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class ArticleTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + 2 * Short.MAX_VALUE);

    public static Article getArticleSample1() {
        return new Article()
            .id(1L)
            .title("title1")
            .slug("slug1")
            .excerpt("excerpt1")
            .renderVersion(1)
            .coverPath("coverPath1")
            .readingTime(1)
            .seoTitle("seoTitle1")
            .seoDescription("seoDescription1");
    }

    public static Article getArticleSample2() {
        return new Article()
            .id(2L)
            .title("title2")
            .slug("slug2")
            .excerpt("excerpt2")
            .renderVersion(2)
            .coverPath("coverPath2")
            .readingTime(2)
            .seoTitle("seoTitle2")
            .seoDescription("seoDescription2");
    }

    public static Article getArticleRandomSampleGenerator() {
        return new Article()
            .id(longCount.incrementAndGet())
            .title(UUID.randomUUID().toString())
            .slug(UUID.randomUUID().toString())
            .excerpt(UUID.randomUUID().toString())
            .renderVersion(intCount.incrementAndGet())
            .coverPath(UUID.randomUUID().toString())
            .readingTime(intCount.incrementAndGet())
            .seoTitle(UUID.randomUUID().toString())
            .seoDescription(UUID.randomUUID().toString());
    }
}
