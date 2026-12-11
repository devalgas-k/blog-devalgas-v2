package com.devalgas.service.custom;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.safety.Safelist;
import org.springframework.stereotype.Component;

/**
 * Removes anything unsafe (scripts, event handlers, javascript: links...) from HTML written in the back-office
 * before it is served to the public site.
 */
@Component
public class HtmlSanitizerExt {

    private static final Safelist SAFELIST = Safelist.relaxed()
        .addTags("figure", "figcaption", "hr", "del", "ins", "mark", "kbd", "abbr")
        .addAttributes(":all", "class")
        .addAttributes("h2", "id")
        .addAttributes("h3", "id")
        .addAttributes("h4", "id")
        .addAttributes("a", "title", "rel", "target")
        .addAttributes("img", "loading", "decoding")
        .preserveRelativeLinks(true);

    /** Only used to resolve relative links while checking them; relative links are kept as written. */
    private static final String BASE_URI = "https://devalgas.invalid/";

    public String sanitize(String html) {
        if (html == null || html.isBlank()) {
            return html;
        }
        Document.OutputSettings settings = new Document.OutputSettings().prettyPrint(false);
        return Jsoup.clean(html, BASE_URI, SAFELIST, settings);
    }
}
