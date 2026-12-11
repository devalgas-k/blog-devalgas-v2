package com.devalgas.config.custom;

import com.devalgas.service.custom.RateLimiterExt;
import java.time.Clock;
import java.time.Duration;
import org.springframework.context.MessageSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.support.ResourceBundleMessageSource;

/**
 * Beans used by the public site API (CTR 1).
 */
@Configuration
public class PublicSiteExtConfiguration {

    public static final String CUSTOM_MESSAGES_BASENAME = "i18n/custom/messages_custom";

    @Bean
    public Clock publicClockExt() {
        return Clock.systemUTC();
    }

    /** 5 contact messages per IP every 10 minutes. */
    @Bean
    public RateLimiterExt contactRateLimiterExt(Clock publicClockExt) {
        return new RateLimiterExt(5, Duration.ofMinutes(10), publicClockExt);
    }

    /** 5 newsletter subscriptions per IP every 10 minutes. */
    @Bean
    public RateLimiterExt newsletterRateLimiterExt(Clock publicClockExt) {
        return new RateLimiterExt(5, Duration.ofMinutes(10), publicClockExt);
    }

    /** 30 cookie consent records per IP every 10 minutes. */
    @Bean
    public RateLimiterExt cookieConsentRateLimiterExt(Clock publicClockExt) {
        return new RateLimiterExt(30, Duration.ofMinutes(10), publicClockExt);
    }

    /**
     * Replaces the auto-configured message source to add the custom bundle next to the generated {@code i18n/messages},
     * without editing the generated {@code application.yml}.
     */
    @Bean
    public MessageSource messageSource() {
        ResourceBundleMessageSource source = new ResourceBundleMessageSource();
        source.setBasenames("i18n/messages", CUSTOM_MESSAGES_BASENAME);
        source.setDefaultEncoding("UTF-8");
        source.setFallbackToSystemLocale(false);
        return source;
    }
}
