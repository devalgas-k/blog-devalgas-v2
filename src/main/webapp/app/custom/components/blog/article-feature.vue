<template>
  <article class="dv-feature dv-crop dv-crop--interactive">
    <figure class="dv-feature__cover">
      <img v-if="cover" :src="cover" alt="" width="1600" height="900" decoding="async" @error="failed = true" />
      <div v-else class="dv-feature__placeholder dv-proof" aria-hidden="true"></div>
    </figure>
    <div class="dv-feature__body">
      <p v-if="article.category" class="dv-feature__category">{{ article.category.name }}</p>
      <h2 class="dv-feature__title">
        <router-link :to="{ name: 'ArticleExt', params: { slug: article.slug } }" class="dv-feature__link">{{ article.title }}</router-link>
      </h2>
      <p class="dv-feature__excerpt">{{ article.excerpt }}</p>
      <p class="dv-feature__meta">
        <time v-if="article.publishedAt" :datetime="article.publishedAt" class="dv-num">{{ date(article.publishedAt) }}</time>
        <span v-if="article.readingTime" class="dv-num">{{ reading(article.readingTime) }}</span>
      </p>
    </div>
  </article>
</template>

<script lang="ts" src="./article-feature.component.ts"></script>

<style lang="scss">
.dv-public .dv-feature {
  display: grid;
  gap: var(--space-6) var(--gutter);
  padding: var(--space-5);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-card);
  background: var(--color-paper-2);

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: center;
    padding: var(--space-6);
  }
}

.dv-public .dv-feature__cover {
  margin: 0;

  img,
  .dv-feature__placeholder {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: var(--radius-control);
  }
}

.dv-public .dv-feature__body {
  display: grid;
  gap: var(--space-4);
}

.dv-public .dv-feature__category {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  font-weight: 500;
}

.dv-public .dv-feature__title {
  font-size: var(--title-lg);
}

.dv-public .dv-feature__link {
  color: var(--color-ink);
  text-decoration: none;

  /* the whole sheet is the link target */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:hover {
    text-decoration: underline;
    text-decoration-color: var(--color-accent);
    text-decoration-thickness: 2px;
  }

  &:focus-visible {
    outline: none;

    &::after {
      outline: 2px solid var(--color-focus);
      outline-offset: 4px;
      border-radius: var(--radius-card);
    }
  }
}

.dv-public .dv-feature__excerpt {
  color: var(--color-ink-2);
  font-size: var(--text-lg);
}

.dv-public .dv-feature__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}
</style>
