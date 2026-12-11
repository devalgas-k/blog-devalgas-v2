package com.devalgas.config;

import java.time.Duration;
import org.ehcache.config.builders.*;
import org.ehcache.jsr107.Eh107Configuration;
import org.hibernate.cache.jcache.ConfigSettings;
import org.springframework.boot.cache.autoconfigure.JCacheManagerCustomizer;
import org.springframework.boot.hibernate.autoconfigure.HibernatePropertiesCustomizer;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import tech.jhipster.config.JHipsterProperties;

@Configuration
@EnableCaching
public class CacheConfiguration {

    private final javax.cache.configuration.Configuration<Object, Object> jcacheConfiguration;

    public CacheConfiguration(JHipsterProperties jHipsterProperties) {
        var ehcache = jHipsterProperties.getCache().getEhcache();

        jcacheConfiguration = Eh107Configuration.fromEhcacheCacheConfiguration(
            CacheConfigurationBuilder.newCacheConfigurationBuilder(
                Object.class,
                Object.class,
                ResourcePoolsBuilder.heap(ehcache.getMaxEntries())
            )
                .withExpiry(ExpiryPolicyBuilder.timeToLiveExpiration(Duration.ofSeconds(ehcache.getTimeToLiveSeconds())))
                .build()
        );
    }

    @Bean
    public HibernatePropertiesCustomizer hibernatePropertiesCustomizer(javax.cache.CacheManager cacheManager) {
        return hibernateProperties -> hibernateProperties.put(ConfigSettings.CACHE_MANAGER, cacheManager);
    }

    @Bean
    public JCacheManagerCustomizer cacheManagerCustomizer() {
        return cm -> {
            createCache(cm, com.devalgas.repository.UserRepository.USERS_BY_LOGIN_CACHE);
            createCache(cm, com.devalgas.repository.UserRepository.USERS_BY_EMAIL_CACHE);
            createCache(cm, com.devalgas.domain.User.class.getName());
            createCache(cm, com.devalgas.domain.Authority.class.getName());
            createCache(cm, com.devalgas.domain.User.class.getName() + ".authorities");
            createCache(cm, com.devalgas.domain.Skill.class.getName());
            createCache(cm, com.devalgas.domain.Technology.class.getName());
            createCache(cm, com.devalgas.domain.Technology.class.getName() + ".projectses");
            createCache(cm, com.devalgas.domain.Expertise.class.getName());
            createCache(cm, com.devalgas.domain.ServiceOffering.class.getName());
            createCache(cm, com.devalgas.domain.Project.class.getName());
            createCache(cm, com.devalgas.domain.Project.class.getName() + ".technologieses");
            createCache(cm, com.devalgas.domain.Category.class.getName());
            createCache(cm, com.devalgas.domain.Tag.class.getName());
            createCache(cm, com.devalgas.domain.Tag.class.getName() + ".articleses");
            createCache(cm, com.devalgas.domain.Article.class.getName());
            createCache(cm, com.devalgas.domain.Article.class.getName() + ".tagses");
            createCache(cm, com.devalgas.domain.ContactMessage.class.getName());
            createCache(cm, com.devalgas.domain.NewsletterSubscription.class.getName());
            createCache(cm, com.devalgas.domain.CookieConsent.class.getName());
            // jhipster-needle-ehcache-add-entry
        };
    }

    private void createCache(javax.cache.CacheManager cm, String cacheName) {
        javax.cache.Cache<Object, Object> cache = cm.getCache(cacheName);
        if (cache != null) {
            cache.clear();
        } else {
            cm.createCache(cacheName, jcacheConfiguration);
        }
    }
}
