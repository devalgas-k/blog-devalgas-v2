<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.expertise.home.createOrEditLabel" data-cy="ExpertiseCreateUpdateHeading">
          {{ t$('blogDevalgasApp.expertise.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="expertise.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="expertise.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="expertise-title">{{ t$('blogDevalgasApp.expertise.title') }}</label>
            <input
              type="text"
              class="form-control"
              name="title"
              id="expertise-title"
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
            <label class="form-control-label" for="expertise-slug">{{ t$('blogDevalgasApp.expertise.slug') }}</label>
            <input
              type="text"
              class="form-control"
              name="slug"
              id="expertise-slug"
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
            <label class="form-control-label" for="expertise-description">{{ t$('blogDevalgasApp.expertise.description') }}</label>
            <textarea
              class="form-control"
              name="description"
              id="expertise-description"
              data-cy="description"
              :class="{ valid: !v$.description.$invalid, invalid: v$.description.$invalid }"
              v-model="v$.description.$model"
              required
            ></textarea>
            <div v-if="v$.description.$anyDirty && v$.description.$invalid">
              <small class="form-text text-danger" v-for="error of v$.description.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="expertise-icon">{{ t$('blogDevalgasApp.expertise.icon') }}</label>
            <input
              type="text"
              class="form-control"
              name="icon"
              id="expertise-icon"
              data-cy="icon"
              :class="{ valid: !v$.icon.$invalid, invalid: v$.icon.$invalid }"
              v-model="v$.icon.$model"
            />
            <div v-if="v$.icon.$anyDirty && v$.icon.$invalid">
              <small class="form-text text-danger" v-for="error of v$.icon.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="expertise-displayOrder">{{ t$('blogDevalgasApp.expertise.displayOrder') }}</label>
            <input
              type="number"
              class="form-control"
              name="displayOrder"
              id="expertise-displayOrder"
              data-cy="displayOrder"
              :class="{ valid: !v$.displayOrder.$invalid, invalid: v$.displayOrder.$invalid }"
              v-model.number="v$.displayOrder.$model"
            />
            <div v-if="v$.displayOrder.$anyDirty && v$.displayOrder.$invalid">
              <small class="form-text text-danger" v-for="error of v$.displayOrder.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              name="active"
              id="expertise-active"
              data-cy="active"
              :class="{ valid: !v$.active.$invalid, invalid: v$.active.$invalid }"
              v-model="v$.active.$model"
              required
            />
            <label class="form-check-label" for="expertise-active">{{ t$('blogDevalgasApp.expertise.active') }}</label>
            <div v-if="v$.active.$anyDirty && v$.active.$invalid">
              <small class="form-text text-danger" v-for="error of v$.active.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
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
<script lang="ts" src="./expertise-update.component.ts"></script>
