package com.devalgas.service.custom;

import com.devalgas.domain.NewsletterSubscription;
import com.devalgas.domain.enumeration.NewsletterStatus;
import com.devalgas.repository.custom.NewsletterSubscriptionExtRepository;
import com.devalgas.service.MailService;
import java.time.Clock;
import java.time.Instant;
import java.util.Locale;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.MessageSource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;
import tech.jhipster.config.JHipsterProperties;

/**
 * Double opt-in newsletter subscription: subscribe sends a confirmation link, confirm activates it,
 * unsubscribe ends it. The response never reveals whether an address was already known.
 */
@Service
@Transactional
public class NewsletterServiceExt {

    private static final Logger LOG = LoggerFactory.getLogger(NewsletterServiceExt.class);

    static final String CONFIRMATION_TEMPLATE = "mail/custom/newsletterConfirmationEmail";
    static final String CONFIRMATION_TITLE_KEY = "custom.email.newsletter.title";

    private final NewsletterSubscriptionExtRepository repository;
    private final MailService mailService;
    private final SpringTemplateEngine templateEngine;
    private final MessageSource messageSource;
    private final JHipsterProperties jHipsterProperties;
    private final Clock clock;

    public NewsletterServiceExt(
        NewsletterSubscriptionExtRepository repository,
        MailService mailService,
        SpringTemplateEngine templateEngine,
        MessageSource messageSource,
        JHipsterProperties jHipsterProperties,
        Clock publicClockExt
    ) {
        this.repository = repository;
        this.mailService = mailService;
        this.templateEngine = templateEngine;
        this.messageSource = messageSource;
        this.jHipsterProperties = jHipsterProperties;
        this.clock = publicClockExt;
    }

    public void subscribe(String rawEmail, Locale locale) {
        String email = rawEmail.trim().toLowerCase(Locale.ROOT);
        Instant now = Instant.now(clock);
        NewsletterSubscription subscription = repository.findOneByEmailIgnoreCase(email).orElse(null);
        if (subscription != null && subscription.getStatus() == NewsletterStatus.CONFIRMED) {
            LOG.debug("Newsletter subscription ignored: already confirmed");
            return;
        }
        if (subscription == null) {
            subscription = new NewsletterSubscription().email(email).createdAt(now).unsubscribeToken(UUID.randomUUID());
        } else if (subscription.getStatus() == NewsletterStatus.UNSUBSCRIBED) {
            subscription.unsubscribeToken(UUID.randomUUID()).unsubscribedAt(null);
        }
        subscription.consent(true).consentAt(now).status(NewsletterStatus.PENDING).confirmationToken(UUID.randomUUID()).confirmedAt(null);
        subscription = repository.save(subscription);
        sendConfirmation(subscription, locale);
    }

    /**
     * @return false if the token is unknown or the subscription was ended.
     */
    public boolean confirm(UUID token) {
        return repository
            .findOneByConfirmationToken(token)
            .filter(subscription -> subscription.getStatus() != NewsletterStatus.UNSUBSCRIBED)
            .map(subscription -> {
                if (subscription.getStatus() == NewsletterStatus.PENDING) {
                    subscription.status(NewsletterStatus.CONFIRMED).confirmedAt(Instant.now(clock));
                }
                return true;
            })
            .orElse(false);
    }

    /**
     * @return false if the token is unknown.
     */
    public boolean unsubscribe(UUID token) {
        return repository
            .findOneByUnsubscribeToken(token)
            .map(subscription -> {
                if (subscription.getStatus() != NewsletterStatus.UNSUBSCRIBED) {
                    subscription.status(NewsletterStatus.UNSUBSCRIBED).unsubscribedAt(Instant.now(clock));
                }
                return true;
            })
            .orElse(false);
    }

    private void sendConfirmation(NewsletterSubscription subscription, Locale locale) {
        String baseUrl = jHipsterProperties.getMail().getBaseUrl();
        Context context = new Context(locale);
        context.setVariable("baseUrl", baseUrl);
        context.setVariable("confirmUrl", baseUrl + "/newsletter/confirmation?token=" + subscription.getConfirmationToken());
        context.setVariable("unsubscribeUrl", baseUrl + "/newsletter/desabonnement?token=" + subscription.getUnsubscribeToken());
        String content = templateEngine.process(CONFIRMATION_TEMPLATE, context);
        String subject = messageSource.getMessage(CONFIRMATION_TITLE_KEY, null, locale);
        mailService.sendEmail(subscription.getEmail(), subject, content, false, true);
    }
}
