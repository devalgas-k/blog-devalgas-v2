<template>
  <div class="dv-article">
    <div class="dv-container">
      <dv-button variant="link" :to="{ name: 'BlogExt' }" class="dv-article__back">{{ t$('custom.blog.back') }}</dv-button>

      <div v-if="loading" class="dv-article__skeleton">
        <dv-skeleton :lines="2" width="70%" />
        <dv-skeleton ratio="16:9" :lines="6" />
      </div>
      <dv-state-message
        v-else-if="error"
        kind="error"
        :title="t$('custom.common.errorTitle')"
        :message="t$('custom.common.error')"
        :action-label="t$('custom.common.retry')"
        @action="reload"
      />

      <article v-else-if="article" class="dv-article__main" aria-labelledby="article-title">
        <header class="dv-article__header">
          <p v-if="article.category" class="dv-article__category">{{ article.category.name }}</p>
          <h1 id="article-title">{{ article.title }}</h1>
          <p class="dv-article__excerpt">{{ article.excerpt }}</p>
          <p class="dv-article__meta">
            <time v-if="article.publishedAt" :datetime="article.publishedAt" class="dv-num">{{
              t$('custom.blog.publishedOn', { date: date(article.publishedAt) })
            }}</time>
            <time v-if="showUpdated" :datetime="article.updatedAt!" class="dv-num">{{
              t$('custom.blog.updatedOn', { date: date(article.updatedAt) })
            }}</time>
            <span v-if="article.readingTime" class="dv-num">{{ reading(article.readingTime) }}</span>
          </p>
          <ul v-if="article.tags.length" class="dv-chip-list" :aria-label="t$('custom.blog.tags')">
            <li v-for="tag in article.tags" :key="tag.id">
              <dv-chip>#{{ tag.name }}</dv-chip>
            </li>
          </ul>
        </header>

        <figure v-if="cover" class="dv-article__cover dv-crop">
          <img
            :src="cover"
            :alt="article.title"
            width="1600"
            height="900"
            fetchpriority="high"
            decoding="async"
            @error="coverFailed = true"
          />
        </figure>

        <article-body :html="article.contentHtml" />

        <nav v-if="article.previous || article.next" class="dv-article__siblings" :aria-label="t$('custom.blog.siblings')">
          <router-link
            v-if="article.previous"
            :to="{ name: 'ArticleExt', params: { slug: article.previous.slug } }"
            class="dv-article__sibling"
            rel="prev"
          >
            <span class="dv-article__sibling-label">{{ t$('custom.blog.previous') }}</span>
            <span class="dv-article__sibling-title">{{ article.previous.title }}</span>
          </router-link>
          <router-link
            v-if="article.next"
            :to="{ name: 'ArticleExt', params: { slug: article.next.slug } }"
            class="dv-article__sibling dv-article__sibling--next"
            rel="next"
          >
            <span class="dv-article__sibling-label">{{ t$('custom.blog.next') }}</span>
            <span class="dv-article__sibling-title">{{ article.next.title }}</span>
          </router-link>
        </nav>

        <div class="dv-article__after">
          <newsletter-form-ext variant="inline" />
          <div class="dv-article__services">
            <p>{{ t$('custom.blog.servicesInvite') }}</p>
            <dv-button :to="{ name: 'Home', hash: '#services' }">{{ t$('custom.blog.servicesLink') }}</dv-button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script lang="ts" src="./article-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-article__back {
  margin-top: var(--space-6);
}

.dv-public .dv-article__skeleton {
  display: grid;
  gap: var(--space-7);
  margin-top: var(--space-7);
}

.dv-public .dv-article__header {
  display: grid;
  gap: var(--space-4);
  max-width: 52rem;
  padding-block: var(--space-7);

  h1 {
    font-size: var(--title-xl);
  }
}

.dv-public .dv-article__category {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  font-weight: 500;
}

.dv-public .dv-article__excerpt {
  max-width: 60ch;
  color: var(--color-ink);
  font-size: var(--text-xl);
  line-height: 1.45;
}

.dv-public .dv-article__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-article__cover {
  margin: 0 0 var(--space-8);

  img {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: var(--radius-card);
  }
}

.dv-public .dv-article__siblings {
  display: grid;
  gap: var(--gutter);
  margin-top: var(--space-9);
  border-top: var(--rule-hair) solid var(--color-ink-2);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.dv-public .dv-article__sibling {
  display: grid;
  gap: var(--space-2);
  padding-block: var(--space-5);
  text-decoration: none;

  &:hover .dv-article__sibling-title {
    text-decoration: underline;
    text-decoration-color: var(--color-accent);
  }
}

.dv-public .dv-article__sibling--next {
  @media (min-width: 768px) {
    grid-column: 2;
    text-align: right;
  }
}

.dv-public .dv-article__sibling-label {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-article__sibling-title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: var(--title-sm);
  line-height: 1.2;
}

.dv-public .dv-article__after {
  display: grid;
  gap: var(--space-7) var(--gutter);
  margin-top: var(--space-8);

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: start;
  }
}

.dv-public .dv-article__services {
  display: grid;
  gap: var(--space-4);
  justify-items: start;
  padding: var(--space-6);
  border: var(--rule-hair) dashed var(--color-rule);
  border-radius: var(--radius-card);

  p {
    color: var(--color-ink);
    font-family: var(--font-display);
    font-size: var(--title-sm);
    line-height: 1.25;
  }
}
</style>
