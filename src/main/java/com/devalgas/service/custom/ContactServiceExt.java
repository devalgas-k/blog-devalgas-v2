package com.devalgas.service.custom;

import com.devalgas.domain.ContactMessage;
import com.devalgas.domain.enumeration.ContactMessageStatus;
import com.devalgas.repository.ContactMessageRepository;
import com.devalgas.service.dto.custom.ContactRequestExtDTO;
import java.time.Clock;
import java.time.Instant;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/**
 * Stores the messages sent from the public contact form.
 */
@Service
@Transactional
public class ContactServiceExt {

    private static final Logger LOG = LoggerFactory.getLogger(ContactServiceExt.class);

    private final ContactMessageRepository contactMessageRepository;
    private final Clock clock;

    public ContactServiceExt(ContactMessageRepository contactMessageRepository, Clock publicClockExt) {
        this.contactMessageRepository = contactMessageRepository;
        this.clock = publicClockExt;
    }

    /**
     * Saves the message, unless the honeypot field was filled (then it is silently dropped).
     *
     * @return true if the message was stored.
     */
    public boolean send(ContactRequestExtDTO request) {
        if (StringUtils.hasText(request.website())) {
            LOG.debug("Contact message dropped: honeypot filled");
            return false;
        }
        ContactMessage message = new ContactMessage()
            .name(request.name().trim())
            .email(request.email().trim().toLowerCase(Locale.ROOT))
            .subject(request.subject())
            .message(request.message().trim())
            .status(ContactMessageStatus.NEW)
            .createdAt(Instant.now(clock));
        contactMessageRepository.save(message);
        return true;
    }
}
