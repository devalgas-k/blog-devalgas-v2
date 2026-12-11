<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.article.home.createOrEditLabel" data-cy="ArticleCreateUpdateHeading">
          {{ t$('blogDevalgasApp.article.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="article.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="article.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-title">{{ t$('blogDevalgasApp.article.title') }}</label>
            <input
              type="text"
              class="form-control"
              name="title"
              id="article-title"
              data-cy="title"
              :class="{ valid: !v$.title.$invalid, invalid: v$.title.$invalid }"
              v-model="v$.title.$model"
              required
            />
            <div v-if="v$.title.$anyDirty && v$.title.$invalid">
              <small class="form-text text-danger" v-for="error of v$.title.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-slug">{{ t$('blogDevalgasApp.article.slug') }}</label>
            <input
              type="text"
              class="form-control"
              name="slug"
              id="article-slug"
              data-cy="slug"
              :class="{ valid: !v$.slug.$invalid, invalid: v$.slug.$invalid }"
              v-model="v$.slug.$model"
              required
            />
            <div v-if="v$.slug.$anyDirty && v$.slug.$invalid">
              <small class="form-text text-danger" v-for="error of v$.slug.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-excerpt">{{ t$('blogDevalgasApp.article.excerpt') }}</label>
            <input
              type="text"
              class="form-control"
              name="excerpt"
              id="article-excerpt"
              data-cy="excerpt"
              :class="{ valid: !v$.excerpt.$invalid, invalid: v$.excerpt.$invalid }"
              v-model="v$.excerpt.$model"
              required
            />
            <div v-if="v$.excerpt.$anyDirty && v$.excerpt.$invalid">
              <small class="form-text text-danger" v-for="error of v$.excerpt.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-contentMd">{{ t$('blogDevalgasApp.article.contentMd') }}</label>
            <textarea
              class="form-control"
              name="contentMd"
              id="article-contentMd"
              data-cy="contentMd"
              :class="{ valid: !v$.contentMd.$invalid, invalid: v$.contentMd.$invalid }"
              v-model="v$.contentMd.$model"
              required
            ></textarea>
            <div v-if="v$.contentMd.$anyDirty && v$.contentMd.$invalid">
              <small class="form-text text-danger" v-for="error of v$.contentMd.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-contentHtml">{{ t$('blogDevalgasApp.article.contentHtml') }}</label>
            <textarea
              class="form-control"
              name="contentHtml"
              id="article-contentHtml"
              data-cy="contentHtml"
              :class="{ valid: !v$.contentHtml.$invalid, invalid: v$.contentHtml.$invalid }"
              v-model="v$.contentHtml.$model"
              required
            ></textarea>
            <div v-if="v$.contentHtml.$anyDirty && v$.contentHtml.$invalid">
              <small class="form-text text-danger" v-for="error of v$.contentHtml.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-renderVersion">{{ t$('blogDevalgasApp.article.renderVersion') }}</label>
            <input
              type="number"
              class="form-control"
              name="renderVersion"
              id="article-renderVersion"
              data-cy="renderVersion"
              :class="{ valid: !v$.renderVersion.$invalid, invalid: v$.renderVersion.$invalid }"
              v-model.number="v$.renderVersion.$model"
              required
            />
            <div v-if="v$.renderVersion.$anyDirty && v$.renderVersion.$invalid">
              <small class="form-text text-danger" v-for="error of v$.renderVersion.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-coverPath">{{ t$('blogDevalgasApp.article.coverPath') }}</label>
            <input
              type="text"
              class="form-control"
              name="coverPath"
              id="article-coverPath"
              data-cy="coverPath"
              :class="{ valid: !v$.coverPath.$invalid, invalid: v$.coverPath.$invalid }"
              v-model="v$.coverPath.$model"
            />
            <div v-if="v$.coverPath.$anyDirty && v$.coverPath.$invalid">
              <small class="form-text text-danger" v-for="error of v$.coverPath.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-status">{{ t$('blogDevalgasApp.article.status') }}</label>
            <select
              class="form-select"
              name="status"
              :class="{ valid: !v$.status.$invalid, invalid: v$.status.$invalid }"
              v-model="v$.status.$model"
              id="article-status"
              data-cy="status"
              required
            >
              <option
                v-for="articleStatus in articleStatusValues"
                :key="articleStatus"
                :value="articleStatus"
                :label="t$('blogDevalgasApp.ArticleStatus.' + articleStatus)"
              >
                {{ articleStatus }}
              </option>
            </select>
            <div v-if="v$.status.$anyDirty && v$.status.$invalid">
              <small class="form-text text-danger" v-for="error of v$.status.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-publishedAt">{{ t$('blogDevalgasApp.article.publishedAt') }}</label>
            <div class="d-flex">
              <input
                id="article-publishedAt"
                data-cy="publishedAt"
                type="datetime-local"
                class="form-control"
                name="publishedAt"
                :class="{ valid: !v$.publishedAt.$invalid, invalid: v$.publishedAt.$invalid }"
                :value="convertDateTimeFromServer(v$.publishedAt.$model)"
                @change="updateInstantField('publishedAt', $event)"
              />
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-updatedAt">{{ t$('blogDevalgasApp.article.updatedAt') }}</label>
            <div class="d-flex">
              <input
                id="article-updatedAt"
                data-cy="updatedAt"
                type="datetime-local"
                class="form-control"
                name="updatedAt"
                :class="{ valid: !v$.updatedAt.$invalid, invalid: v$.updatedAt.$invalid }"
                required
                :value="convertDateTimeFromServer(v$.updatedAt.$model)"
                @change="updateInstantField('updatedAt', $event)"
              />
            </div>
            <div v-if="v$.updatedAt.$anyDirty && v$.updatedAt.$invalid">
              <small class="form-text text-danger" v-for="error of v$.updatedAt.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-readingTime">{{ t$('blogDevalgasApp.article.readingTime') }}</label>
            <input
              type="number"
              class="form-control"
              name="readingTime"
              id="article-readingTime"
              data-cy="readingTime"
              :class="{ valid: !v$.readingTime.$invalid, invalid: v$.readingTime.$invalid }"
              v-model.number="v$.readingTime.$model"
            />
            <div v-if="v$.readingTime.$anyDirty && v$.readingTime.$invalid">
              <small class="form-text text-danger" v-for="error of v$.readingTime.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-seoTitle">{{ t$('blogDevalgasApp.article.seoTitle') }}</label>
            <input
              type="text"
              class="form-control"
              name="seoTitle"
              id="article-seoTitle"
              data-cy="seoTitle"
              :class="{ valid: !v$.seoTitle.$invalid, invalid: v$.seoTitle.$invalid }"
              v-model="v$.seoTitle.$model"
            />
            <div v-if="v$.seoTitle.$anyDirty && v$.seoTitle.$invalid">
              <small class="form-text text-danger" v-for="error of v$.seoTitle.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article-seoDescription">{{ t$('blogDevalgasApp.article.seoDescription') }}</label>
            <input
              type="text"
              class="form-control"
              name="seoDescription"
              id="article-seoDescription"
              data-cy="seoDescription"
              :class="{ valid: !v$.seoDescription.$invalid, invalid: v$.seoDescription.$invalid }"
              v-model="v$.seoDescription.$model"
            />
            <div v-if="v$.seoDescription.$anyDirty && v$.seoDescription.$invalid">
              <small class="form-text text-danger" v-for="error of v$.seoDescription.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="article">{{ t$('blogDevalgasApp.article.category') }}</label>
            <select class="form-select" id="article-category" data-cy="category" name="category" v-model="article.category" required>
              <option v-if="!article.category" :value="null" selected></option>
              <option
                :value="article.category && categoryOption.id === article.category.id ? article.category : categoryOption"
                v-for="categoryOption in categories"
                :key="categoryOption.id"
              >
                {{ categoryOption.name }}
              </option>
            </select>
          </div>
          <div v-if="v$.category.$anyDirty && v$.category.$invalid">
            <small class="form-text text-danger" v-for="error of v$.category.$errors" :key="error.$uid">{{ error.$message }}</small>
          </div>
          <div class="mb-3">
            <label for="article">{{ t$('blogDevalgasApp.article.tags') }}</label>
            <select
              class="form-select"
              id="article-tagses"
              data-cy="tags"
              multiple
              name="tags"
              v-if="article.tagses !== undefined"
              v-model="article.tagses"
            >
              <option :value="getSelected(article.tagses, tagOption, 'id')" v-for="tagOption in tags" :key="tagOption.id">
                {{ tagOption.name }}
              </option>
            </select>
          </div>
        </div>
        <div>
          <button type="button" id="cancel-save" data-cy="entityCreateCancelButton" class="btn btn-info" @click="previousState()">
            <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
          </button>
          <button
            type="submit"
            id="save-entity"
            data-cy="entityCreateSaveButton"
            :disabled="v$.$invalid || isSaving"
            class="btn btn-primary"
          >
            <font-awesome-icon icon="save"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.save') }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
<script lang="ts" src="./article-update.component.ts"></script>
