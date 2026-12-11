package com.devalgas.service.custom;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class HtmlSanitizerExtTest {

    private final HtmlSanitizerExt sanitizer = new HtmlSanitizerExt();

    @Test
    void removesScriptsAndEventHandlers() {
        String result = sanitizer.sanitize("<p onclick=\"alert(1)\">Hello</p><script>alert(2)</script>");
        assertThat(result).isEqualTo("<p>Hello</p>");
    }

    @Test
    void removesJavascriptLinks() {
        assertThat(sanitizer.sanitize("<a href=\"javascript:alert(1)\">x</a>")).isEqualTo("<a>x</a>");
    }

    @Test
    void keepsArticleMarkup() {
        String html =
            "<h2 id=\"intro\">Intro</h2><pre><code class=\"language-java\">var a = 1;</code></pre>" +
            "<figure><img src=\"/content/media/a.png\" alt=\"A\"><figcaption>A</figcaption></figure>" +
            "<a href=\"https://example.com\">link</a><a href=\"#intro\">top</a>";
        assertThat(sanitizer.sanitize(html)).isEqualTo(html);
    }

    @Test
    void removesDataUrlsInImages() {
        assertThat(sanitizer.sanitize("<img src=\"data:text/html;base64,AAAA\" alt=\"x\">")).isEqualTo("<img alt=\"x\">");
    }

    @Test
    void keepsNullAndBlank() {
        assertThat(sanitizer.sanitize(null)).isNull();
        assertThat(sanitizer.sanitize(" ")).isEqualTo(" ");
    }
}
