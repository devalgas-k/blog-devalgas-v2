<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.tag.home.createOrEditLabel" data-cy="TagCreateUpdateHeading">
          {{ t$('blogDevalgasApp.tag.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="tag.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="tag.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="tag-name">{{ t$('blogDevalgasApp.tag.name') }}</label>
            <input
              type="text"
              class="form-control"
              name="name"
              id="tag-name"
              data-cy="name"
              :class="{ valid: !v$.name.$invalid, invalid: v$.name.$invalid }"
              v-model="v$.name.$model"
              required
            />
            <div v-if="v$.name.$anyDirty && v$.name.$invalid">
              <small class="form-text text-danger" v-for="error of v$.name.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="tag-slug">{{ t$('blogDevalgasApp.tag.slug') }}</label>
            <input
              type="text"
              class="form-control"
              name="slug"
              id="tag-slug"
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
            <label for="tag">{{ t$('blogDevalgasApp.tag.articles') }}</label>
            <select
              class="form-select"
              id="tag-articleses"
              data-cy="articles"
              multiple
              name="articles"
              v-if="tag.articleses !== undefined"
              v-model="tag.articleses"
            >
              <option :value="getSelected(tag.articleses, articleOption, 'id')" v-for="articleOption in articles" :key="articleOption.id">
                {{ articleOption.id }}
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
<script lang="ts" src="./tag-update.component.ts"></script>
