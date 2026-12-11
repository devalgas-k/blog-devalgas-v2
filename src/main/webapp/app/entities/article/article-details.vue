<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="article">
        <h2 class="jh-entity-heading" data-cy="articleDetailsHeading">
          <span>{{ t$('blogDevalgasApp.article.detail.title') }}</span> {{ article.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.article.title') }}</span>
          </dt>
          <dd>
            <span>{{ article.title }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.slug') }}</span>
          </dt>
          <dd>
            <span>{{ article.slug }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.excerpt') }}</span>
          </dt>
          <dd>
            <span>{{ article.excerpt }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.contentMd') }}</span>
          </dt>
          <dd>
            <span>{{ article.contentMd }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.contentHtml') }}</span>
          </dt>
          <dd>
            <span>{{ article.contentHtml }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.renderVersion') }}</span>
          </dt>
          <dd>
            <span>{{ article.renderVersion }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.coverPath') }}</span>
          </dt>
          <dd>
            <span>{{ article.coverPath }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.status') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.ArticleStatus.' + article.status) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.publishedAt') }}</span>
          </dt>
          <dd>
            <span v-if="article.publishedAt">{{ formatDateLong(article.publishedAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.updatedAt') }}</span>
          </dt>
          <dd>
            <span v-if="article.updatedAt">{{ formatDateLong(article.updatedAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.readingTime') }}</span>
          </dt>
          <dd>
            <span>{{ article.readingTime }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.seoTitle') }}</span>
          </dt>
          <dd>
            <span>{{ article.seoTitle }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.seoDescription') }}</span>
          </dt>
          <dd>
            <span>{{ article.seoDescription }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.category') }}</span>
          </dt>
          <dd>
            <div v-if="article.category">
              <router-link :to="{ name: 'CategoryView', params: { categoryId: article.category.id } }">{{
                article.category.name
              }}</router-link>
            </div>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.article.tags') }}</span>
          </dt>
          <dd>
            <span v-for="(tags, i) in article.tagses" :key="tags.id"
              >{{ i > 0 ? ', ' : '' }}
              <router-link :to="{ name: 'TagView', params: { tagId: tags.id } }">{{ tags.name }}</router-link>
            </span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link v-if="article.id" :to="{ name: 'ArticleEdit', params: { articleId: article.id } }" custom v-slot="{ navigate }">
          <button @click="navigate" class="btn btn-primary">
            <font-awesome-icon icon="pencil-alt"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.edit') }}</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./article-details.component.ts"></script>
