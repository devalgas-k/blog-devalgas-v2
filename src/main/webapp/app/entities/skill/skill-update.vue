<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.skill.home.createOrEditLabel" data-cy="SkillCreateUpdateHeading">
          {{ t$('blogDevalgasApp.skill.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="skill.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="skill.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="skill-name">{{ t$('blogDevalgasApp.skill.name') }}</label>
            <input
              type="text"
              class="form-control"
              name="name"
              id="skill-name"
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
            <label class="form-control-label" for="skill-description">{{ t$('blogDevalgasApp.skill.description') }}</label>
            <input
              type="text"
              class="form-control"
              name="description"
              id="skill-description"
              data-cy="description"
              :class="{ valid: !v$.description.$invalid, invalid: v$.description.$invalid }"
              v-model="v$.description.$model"
            />
            <div v-if="v$.description.$anyDirty && v$.description.$invalid">
              <small class="form-text text-danger" v-for="error of v$.description.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="skill-category">{{ t$('blogDevalgasApp.skill.category') }}</label>
            <select
              class="form-select"
              name="category"
              :class="{ valid: !v$.category.$invalid, invalid: v$.category.$invalid }"
              v-model="v$.category.$model"
              id="skill-category"
              data-cy="category"
              required
            >
              <option
                v-for="skillCategory in skillCategoryValues"
                :key="skillCategory"
                :value="skillCategory"
                :label="t$('blogDevalgasApp.SkillCategory.' + skillCategory)"
              >
                {{ skillCategory }}
              </option>
            </select>
            <div v-if="v$.category.$anyDirty && v$.category.$invalid">
              <small class="form-text text-danger" v-for="error of v$.category.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="skill-icon">{{ t$('blogDevalgasApp.skill.icon') }}</label>
            <input
              type="text"
              class="form-control"
              name="icon"
              id="skill-icon"
              data-cy="icon"
              :class="{ valid: !v$.icon.$invalid, invalid: v$.icon.$invalid }"
              v-model="v$.icon.$model"
            />
            <div v-if="v$.icon.$anyDirty && v$.icon.$invalid">
              <small class="form-text text-danger" v-for="error of v$.icon.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="skill-displayOrder">{{ t$('blogDevalgasApp.skill.displayOrder') }}</label>
            <input
              type="number"
              class="form-control"
              name="displayOrder"
              id="skill-displayOrder"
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
              id="skill-active"
              data-cy="active"
              :class="{ valid: !v$.active.$invalid, invalid: v$.active.$invalid }"
              v-model="v$.active.$model"
              required
            />
            <label class="form-check-label" for="skill-active">{{ t$('blogDevalgasApp.skill.active') }}</label>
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
<script lang="ts" src="./skill-update.component.ts"></script>
