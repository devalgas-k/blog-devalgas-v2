package com.devalgas.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class ServiceOfferingTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + 2L * Integer.MAX_VALUE);
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + 2 * Short.MAX_VALUE);

    public static ServiceOffering getServiceOfferingSample1() {
        return new ServiceOffering().id(1L).title("title1").slug("slug1").currency("currency1").priceLabel("priceLabel1").displayOrder(1);
    }

    public static ServiceOffering getServiceOfferingSample2() {
        return new ServiceOffering().id(2L).title("title2").slug("slug2").currency("currency2").priceLabel("priceLabel2").displayOrder(2);
    }

    public static ServiceOffering getServiceOfferingRandomSampleGenerator() {
        return new ServiceOffering()
            .id(longCount.incrementAndGet())
            .title(UUID.randomUUID().toString())
            .slug(UUID.randomUUID().toString())
            .currency(UUID.randomUUID().toString())
            .priceLabel(UUID.randomUUID().toString())
            .displayOrder(intCount.incrementAndGet());
    }
}
