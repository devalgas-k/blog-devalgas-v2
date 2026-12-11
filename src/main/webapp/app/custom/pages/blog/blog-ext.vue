<template>
  <div class="dv-blog">
    <div class="dv-container">
      <header class="dv-page-header dv-blog__header">
        <h1>{{ t$('custom.blog.title') }}</h1>
        <p>{{ t$('custom.blog.lead') }}</p>
        <search-field :model-value="query.q" @update:model-value="setSearch" />
      </header>

      <article-feature v-if="feature" :article="feature" class="dv-blog__feature" />

      <div id="blog-list" class="dv-blog__list">
        <category-filter
          v-if="categories.length"
          :categories="categories"
          :model-value="query.category"
          @update:model-value="setCategory"
        />

        <div v-if="loading" class="dv-blog__skeleton">
          <dv-skeleton v-for="n in 3" :key="n" :lines="3" />
        </div>
        <dv-state-message
          v-else-if="error"
          kind="error"
          :title="t$('custom.common.errorTitle')"
          :message="t$('custom.common.error')"
          :action-label="t$('custom.common.retry')"
          @action="reload"
        />
        <template v-else-if="pageData">
          <article-index v-if="list.length" :articles="list" />
          <dv-state-message
            v-else-if="filtered"
            kind="empty"
            :title="t$('custom.blog.noResults')"
            :action-label="t$('custom.blog.clearSearch')"
            @action="clearFilters"
          />
          <dv-state-message v-else-if="!feature" kind="empty" :title="t$('custom.blog.empty')" />
          <pagination-ext :page="pageData.page" :total-pages="pageData.totalPages" @change="changePage" />
        </template>
      </div>
    </div>
    <newsletter-form-ext variant="band" />
  </div>
</template>

<script lang="ts" src="./blog-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-blog__header {
  padding-bottom: var(--space-8);
}

.dv-public .dv-blog__feature {
  margin-bottom: var(--space-9);
}

.dv-public .dv-blog__list {
  display: grid;
  gap: var(--space-6);
}

.dv-public .dv-blog__skeleton {
  display: grid;
  gap: var(--space-7);
}
</style>
