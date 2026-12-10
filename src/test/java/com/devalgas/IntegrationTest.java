package com.devalgas;

import com.devalgas.config.AsyncSyncConfiguration;
import com.devalgas.config.EmbeddedSQL;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Base composite annotation for integration tests.
 */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@SpringBootTest(classes = { BlogDevalgasApp.class, AsyncSyncConfiguration.class, com.devalgas.config.JacksonHibernateConfiguration.class })
@EmbeddedSQL
public @interface IntegrationTest {}
