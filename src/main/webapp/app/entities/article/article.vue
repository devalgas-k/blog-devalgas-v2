<template>
  <div>
    <h2 id="page-heading" data-cy="ArticleHeading">
      <span id="article">{{ t$('blogDevalgasApp.article.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.article.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'ArticleCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-article"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.article.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && articles?.length === 0">
      <span>{{ t$('blogDevalgasApp.article.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="articles?.length > 0">
      <table class="table table-striped" aria-describedby="articles">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.title') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.slug') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.excerpt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.contentMd') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.contentHtml') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.renderVersion') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.coverPath') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.status') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.publishedAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.updatedAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.readingTime') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.seoTitle') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.seoDescription') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.category') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.article.tags') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="article in articles" :key="article.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'ArticleView', params: { articleId: article.id } }">{{ article.id }}</router-link>
            </td>
            <td>{{ article.title }}</td>
            <td>{{ article.slug }}</td>
            <td>{{ article.excerpt }}</td>
            <td>{{ article.contentMd }}</td>
            <td>{{ article.contentHtml }}</td>
            <td>{{ article.renderVersion }}</td>
            <td>{{ article.coverPath }}</td>
            <td>{{ t$('blogDevalgasApp.ArticleStatus.' + article.status) }}</td>
            <td>{{ formatDateShort(article.publishedAt) || '' }}</td>
            <td>{{ formatDateShort(article.updatedAt) || '' }}</td>
            <td>{{ article.readingTime }}</td>
            <td>{{ article.seoTitle }}</td>
            <td>{{ article.seoDescription }}</td>
            <td>
              <div v-if="article.category">
                <router-link :to="{ name: 'CategoryView', params: { categoryId: article.category.id } }">{{
                  article.category.name
                }}</router-link>
              </div>
            </td>
            <td>
              <span v-for="(tags, i) in article.tagses" :key="tags.id"
                >{{ i > 0 ? ', ' : '' }}
                <router-link class="form-control-static" :to="{ name: 'TagView', params: { tagId: tags.id } }">{{ tags.name }}</router-link>
              </span>
            </td>
            <td class="text-end">
              <div class="btn-group">
                <router-link :to="{ name: 'ArticleView', params: { articleId: article.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link :to="{ name: 'ArticleEdit', params: { articleId: article.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(article)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
                  <font-awesome-icon icon="trash"></font-awesome-icon>
                  <span class="d-none d-md-inline">{{ t$('entity.action.delete') }}</span>
                </b-button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <b-modal ref="removeEntity" id="removeEntity">
      <template #title>
        <span id="blogDevalgasApp.article.delete.question" data-cy="articleDeleteDialogHeading">{{ t$('entity.delete.title') }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-article-heading">{{ t$('blogDevalgasApp.article.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-article"
            data-cy="entityConfirmDeleteButton"
            @click="removeArticle"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./article.component.ts"></script>
