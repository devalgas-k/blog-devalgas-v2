<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.technology.home.createOrEditLabel" data-cy="TechnologyCreateUpdateHeading">
          {{ t$('blogDevalgasApp.technology.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="technology.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="technology.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="technology-name">{{ t$('blogDevalgasApp.technology.name') }}</label>
            <input
              type="text"
              class="form-control"
              name="name"
              id="technology-name"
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
            <label class="form-control-label" for="technology-category">{{ t$('blogDevalgasApp.technology.category') }}</label>
            <select
              class="form-select"
              name="category"
              :class="{ valid: !v$.category.$invalid, invalid: v$.category.$invalid }"
              v-model="v$.category.$model"
              id="technology-category"
              data-cy="category"
              required
            >
              <option
                v-for="technologyCategory in technologyCategoryValues"
                :key="technologyCategory"
                :value="technologyCategory"
                :label="t$('blogDevalgasApp.TechnologyCategory.' + technologyCategory)"
              >
                {{ technologyCategory }}
              </option>
            </select>
            <div v-if="v$.category.$anyDirty && v$.category.$invalid">
              <small class="form-text text-danger" v-for="error of v$.category.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="technology-logoPath">{{ t$('blogDevalgasApp.technology.logoPath') }}</label>
            <input
              type="text"
              class="form-control"
              name="logoPath"
              id="technology-logoPath"
              data-cy="logoPath"
              :class="{ valid: !v$.logoPath.$invalid, invalid: v$.logoPath.$invalid }"
              v-model="v$.logoPath.$model"
            />
            <div v-if="v$.logoPath.$anyDirty && v$.logoPath.$invalid">
              <small class="form-text text-danger" v-for="error of v$.logoPath.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="technology-websiteUrl">{{ t$('blogDevalgasApp.technology.websiteUrl') }}</label>
            <input
              type="text"
              class="form-control"
              name="websiteUrl"
              id="technology-websiteUrl"
              data-cy="websiteUrl"
              :class="{ valid: !v$.websiteUrl.$invalid, invalid: v$.websiteUrl.$invalid }"
              v-model="v$.websiteUrl.$model"
            />
            <div v-if="v$.websiteUrl.$anyDirty && v$.websiteUrl.$invalid">
              <small class="form-text text-danger" v-for="error of v$.websiteUrl.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="technology-displayOrder">{{ t$('blogDevalgasApp.technology.displayOrder') }}</label>
            <input
              type="number"
              class="form-control"
              name="displayOrder"
              id="technology-displayOrder"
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
              id="technology-active"
              data-cy="active"
              :class="{ valid: !v$.active.$invalid, invalid: v$.active.$invalid }"
              v-model="v$.active.$model"
              required
            />
            <label class="form-check-label" for="technology-active">{{ t$('blogDevalgasApp.technology.active') }}</label>
            <div v-if="v$.active.$anyDirty && v$.active.$invalid">
              <small class="form-text text-danger" v-for="error of v$.active.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label for="technology">{{ t$('blogDevalgasApp.technology.projects') }}</label>
            <select
              class="form-select"
              id="technology-projectses"
              data-cy="projects"
              multiple
              name="projects"
              v-if="technology.projectses !== undefined"
              v-model="technology.projectses"
            >
              <option
                :value="getSelected(technology.projectses, projectOption, 'id')"
                v-for="projectOption in projects"
                :key="projectOption.id"
              >
                {{ projectOption.id }}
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
<script lang="ts" src="./technology-update.component.ts"></script>
