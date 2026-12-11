<template>
  <article class="dv-row">
    <time v-if="article.publishedAt" :datetime="article.publishedAt" class="dv-row__date dv-num">{{ date(article.publishedAt) }}</time>
    <div class="dv-row__body">
      <h3 class="dv-row__title">
        <router-link :to="{ name: 'ArticleExt', params: { slug: article.slug } }" class="dv-row__link">{{ article.title }}</router-link>
      </h3>
      <p class="dv-row__excerpt">{{ article.excerpt }}</p>
      <ul v-if="article.category || article.tags.length" class="dv-chip-list dv-row__chips">
        <li v-if="article.category">
          <dv-chip>{{ article.category.name }}</dv-chip>
        </li>
        <li v-for="tag in article.tags" :key="tag.id">
          <dv-chip>#{{ tag.name }}</dv-chip>
        </li>
      </ul>
    </div>
    <img
      v-if="cover"
      :src="cover"
      alt=""
      class="dv-row__thumb"
      width="320"
      height="240"
      loading="lazy"
      decoding="async"
      @error="hideOnError"
    />
  </article>
</template>

<script lang="ts" src="./article-row.component.ts"></script>

<style lang="scss">
.dv-public .dv-row {
  position: relative;
  display: grid;
  gap: var(--space-3) var(--gutter);
  padding-block: var(--space-6);

  @media (min-width: 768px) {
    grid-template-columns: 9rem minmax(0, 1fr) 10rem;
    align-items: start;
  }
}

.dv-public .dv-row__date {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  padding-top: 0.4em;
}

.dv-public .dv-row__body {
  display: grid;
  gap: var(--space-3);
}

.dv-public .dv-row__title {
  font-size: var(--title-md);
  line-height: 1.1;
}

.dv-public .dv-row__link {
  color: var(--color-ink);
  text-decoration: none;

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
}

.dv-public .dv-row__excerpt {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  max-width: 62ch;
  color: var(--color-ink-2);
}

.dv-public .dv-row__thumb {
  display: none;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius-control);

  @media (min-width: 768px) {
    display: block;
  }
}
</style>
