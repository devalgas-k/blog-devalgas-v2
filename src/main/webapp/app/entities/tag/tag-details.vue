<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="tag">
        <h2 class="jh-entity-heading" data-cy="tagDetailsHeading">
          <span>{{ t$('blogDevalgasApp.tag.detail.title') }}</span> {{ tag.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.tag.name') }}</span>
          </dt>
          <dd>
            <span>{{ tag.name }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.tag.slug') }}</span>
          </dt>
          <dd>
            <span>{{ tag.slug }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.tag.articles') }}</span>
          </dt>
          <dd>
            <span v-for="(articles, i) in tag.articleses" :key="articles.id"
              >{{ i > 0 ? ', ' : '' }}
              <router-link :to="{ name: 'ArticleView', params: { articleId: articles.id } }">{{ articles.id }}</router-link>
            </span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link v-if="tag.id" :to="{ name: 'TagEdit', params: { tagId: tag.id } }" custom v-slot="{ navigate }">
          <button @click="navigate" class="btn btn-primary">
            <font-awesome-icon icon="pencil-alt"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.edit') }}</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./tag-details.component.ts"></script>
