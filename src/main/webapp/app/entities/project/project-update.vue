<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.project.home.createOrEditLabel" data-cy="ProjectCreateUpdateHeading">
          {{ t$('blogDevalgasApp.project.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="project.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="project.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-title">{{ t$('blogDevalgasApp.project.title') }}</label>
            <input
              type="text"
              class="form-control"
              name="title"
              id="project-title"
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
            <label class="form-control-label" for="project-slug">{{ t$('blogDevalgasApp.project.slug') }}</label>
            <input
              type="text"
              class="form-control"
              name="slug"
              id="project-slug"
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
            <label class="form-control-label" for="project-summary">{{ t$('blogDevalgasApp.project.summary') }}</label>
            <input
              type="text"
              class="form-control"
              name="summary"
              id="project-summary"
              data-cy="summary"
              :class="{ valid: !v$.summary.$invalid, invalid: v$.summary.$invalid }"
              v-model="v$.summary.$model"
              required
            />
            <div v-if="v$.summary.$anyDirty && v$.summary.$invalid">
              <small class="form-text text-danger" v-for="error of v$.summary.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-contentMd">{{ t$('blogDevalgasApp.project.contentMd') }}</label>
            <textarea
              class="form-control"
              name="contentMd"
              id="project-contentMd"
              data-cy="contentMd"
              :class="{ valid: !v$.contentMd.$invalid, invalid: v$.contentMd.$invalid }"
              v-model="v$.contentMd.$model"
            ></textarea>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-contentHtml">{{ t$('blogDevalgasApp.project.contentHtml') }}</label>
            <textarea
              class="form-control"
              name="contentHtml"
              id="project-contentHtml"
              data-cy="contentHtml"
              :class="{ valid: !v$.contentHtml.$invalid, invalid: v$.contentHtml.$invalid }"
              v-model="v$.contentHtml.$model"
            ></textarea>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-coverPath">{{ t$('blogDevalgasApp.project.coverPath') }}</label>
            <input
              type="text"
              class="form-control"
              name="coverPath"
              id="project-coverPath"
              data-cy="coverPath"
              :class="{ valid: !v$.coverPath.$invalid, invalid: v$.coverPath.$invalid }"
              v-model="v$.coverPath.$model"
            />
            <div v-if="v$.coverPath.$anyDirty && v$.coverPath.$invalid">
              <small class="form-text text-danger" v-for="error of v$.coverPath.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-demoUrl">{{ t$('blogDevalgasApp.project.demoUrl') }}</label>
            <input
              type="text"
              class="form-control"
              name="demoUrl"
              id="project-demoUrl"
              data-cy="demoUrl"
              :class="{ valid: !v$.demoUrl.$invalid, invalid: v$.demoUrl.$invalid }"
              v-model="v$.demoUrl.$model"
            />
            <div v-if="v$.demoUrl.$anyDirty && v$.demoUrl.$invalid">
              <small class="form-text text-danger" v-for="error of v$.demoUrl.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-sourceCodeUrl">{{ t$('blogDevalgasApp.project.sourceCodeUrl') }}</label>
            <input
              type="text"
              class="form-control"
              name="sourceCodeUrl"
              id="project-sourceCodeUrl"
              data-cy="sourceCodeUrl"
              :class="{ valid: !v$.sourceCodeUrl.$invalid, invalid: v$.sourceCodeUrl.$invalid }"
              v-model="v$.sourceCodeUrl.$model"
            />
            <div v-if="v$.sourceCodeUrl.$anyDirty && v$.sourceCodeUrl.$invalid">
              <small class="form-text text-danger" v-for="error of v$.sourceCodeUrl.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-status">{{ t$('blogDevalgasApp.project.status') }}</label>
            <select
              class="form-select"
              name="status"
              :class="{ valid: !v$.status.$invalid, invalid: v$.status.$invalid }"
              v-model="v$.status.$model"
              id="project-status"
              data-cy="status"
              required
            >
              <option
                v-for="projectStatus in projectStatusValues"
                :key="projectStatus"
                :value="projectStatus"
                :label="t$('blogDevalgasApp.ProjectStatus.' + projectStatus)"
              >
                {{ projectStatus }}
              </option>
            </select>
            <div v-if="v$.status.$anyDirty && v$.status.$invalid">
              <small class="form-text text-danger" v-for="error of v$.status.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              name="featured"
              id="project-featured"
              data-cy="featured"
              :class="{ valid: !v$.featured.$invalid, invalid: v$.featured.$invalid }"
              v-model="v$.featured.$model"
              required
            />
            <label class="form-check-label" for="project-featured">{{ t$('blogDevalgasApp.project.featured') }}</label>
            <div v-if="v$.featured.$anyDirty && v$.featured.$invalid">
              <small class="form-text text-danger" v-for="error of v$.featured.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-startDate">{{ t$('blogDevalgasApp.project.startDate') }}</label>
            <b-input-group class="mb-3">
              <b-input-group-prepend>
                <b-form-datepicker
                  aria-controls="project-startDate"
                  v-model="v$.startDate.$model"
                  name="startDate"
                  class="form-control"
                  :locale="currentLanguage"
                  button-only
                  today-button
                  reset-button
                  close-button
                >
                </b-form-datepicker>
              </b-input-group-prepend>
              <b-form-input
                id="project-startDate"
                data-cy="startDate"
                type="text"
                class="form-control"
                name="startDate"
                :class="{ valid: !v$.startDate.$invalid, invalid: v$.startDate.$invalid }"
                v-model="v$.startDate.$model"
              />
            </b-input-group>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-endDate">{{ t$('blogDevalgasApp.project.endDate') }}</label>
            <b-input-group class="mb-3">
              <b-input-group-prepend>
                <b-form-datepicker
                  aria-controls="project-endDate"
                  v-model="v$.endDate.$model"
                  name="endDate"
                  class="form-control"
                  :locale="currentLanguage"
                  button-only
                  today-button
                  reset-button
                  close-button
                >
                </b-form-datepicker>
              </b-input-group-prepend>
              <b-form-input
                id="project-endDate"
                data-cy="endDate"
                type="text"
                class="form-control"
                name="endDate"
                :class="{ valid: !v$.endDate.$invalid, invalid: v$.endDate.$invalid }"
                v-model="v$.endDate.$model"
              />
            </b-input-group>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="project-displayOrder">{{ t$('blogDevalgasApp.project.displayOrder') }}</label>
            <input
              type="number"
              class="form-control"
              name="displayOrder"
              id="project-displayOrder"
              data-cy="displayOrder"
              :class="{ valid: !v$.displayOrder.$invalid, invalid: v$.displayOrder.$invalid }"
              v-model.number="v$.displayOrder.$model"
            />
            <div v-if="v$.displayOrder.$anyDirty && v$.displayOrder.$invalid">
              <small class="form-text text-danger" v-for="error of v$.displayOrder.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label for="project">{{ t$('blogDevalgasApp.project.technologies') }}</label>
            <select
              class="form-select"
              id="project-technologieses"
              data-cy="technologies"
              multiple
              name="technologies"
              v-if="project.technologieses !== undefined"
              v-model="project.technologieses"
            >
              <option
                :value="getSelected(project.technologieses, technologyOption, 'id')"
                v-for="technologyOption in technologies"
                :key="technologyOption.id"
              >
                {{ technologyOption.name }}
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
<script lang="ts" src="./project-update.component.ts"></script>
