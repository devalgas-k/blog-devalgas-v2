<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.serviceOffering.home.createOrEditLabel" data-cy="ServiceOfferingCreateUpdateHeading">
          {{ t$('blogDevalgasApp.serviceOffering.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="serviceOffering.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="serviceOffering.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="service-offering-title">{{ t$('blogDevalgasApp.serviceOffering.title') }}</label>
            <input
              type="text"
              class="form-control"
              name="title"
              id="service-offering-title"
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
            <label class="form-control-label" for="service-offering-slug">{{ t$('blogDevalgasApp.serviceOffering.slug') }}</label>
            <input
              type="text"
              class="form-control"
              name="slug"
              id="service-offering-slug"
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
            <label class="form-control-label" for="service-offering-type">{{ t$('blogDevalgasApp.serviceOffering.type') }}</label>
            <select
              class="form-select"
              name="type"
              :class="{ valid: !v$.type.$invalid, invalid: v$.type.$invalid }"
              v-model="v$.type.$model"
              id="service-offering-type"
              data-cy="type"
              required
            >
              <option
                v-for="serviceType in serviceTypeValues"
                :key="serviceType"
                :value="serviceType"
                :label="t$('blogDevalgasApp.ServiceType.' + serviceType)"
              >
                {{ serviceType }}
              </option>
            </select>
            <div v-if="v$.type.$anyDirty && v$.type.$invalid">
              <small class="form-text text-danger" v-for="error of v$.type.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="service-offering-description">{{
              t$('blogDevalgasApp.serviceOffering.description')
            }}</label>
            <textarea
              class="form-control"
              name="description"
              id="service-offering-description"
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
            <label class="form-control-label" for="service-offering-priceFrom">{{ t$('blogDevalgasApp.serviceOffering.priceFrom') }}</label>
            <input
              type="number"
              class="form-control"
              name="priceFrom"
              id="service-offering-priceFrom"
              data-cy="priceFrom"
              :class="{ valid: !v$.priceFrom.$invalid, invalid: v$.priceFrom.$invalid }"
              v-model.number="v$.priceFrom.$model"
            />
            <div v-if="v$.priceFrom.$anyDirty && v$.priceFrom.$invalid">
              <small class="form-text text-danger" v-for="error of v$.priceFrom.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="service-offering-currency">{{ t$('blogDevalgasApp.serviceOffering.currency') }}</label>
            <input
              type="text"
              class="form-control"
              name="currency"
              id="service-offering-currency"
              data-cy="currency"
              :class="{ valid: !v$.currency.$invalid, invalid: v$.currency.$invalid }"
              v-model="v$.currency.$model"
            />
            <div v-if="v$.currency.$anyDirty && v$.currency.$invalid">
              <small class="form-text text-danger" v-for="error of v$.currency.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="service-offering-priceLabel">{{
              t$('blogDevalgasApp.serviceOffering.priceLabel')
            }}</label>
            <input
              type="text"
              class="form-control"
              name="priceLabel"
              id="service-offering-priceLabel"
              data-cy="priceLabel"
              :class="{ valid: !v$.priceLabel.$invalid, invalid: v$.priceLabel.$invalid }"
              v-model="v$.priceLabel.$model"
            />
            <div v-if="v$.priceLabel.$anyDirty && v$.priceLabel.$invalid">
              <small class="form-text text-danger" v-for="error of v$.priceLabel.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="service-offering-displayOrder">{{
              t$('blogDevalgasApp.serviceOffering.displayOrder')
            }}</label>
            <input
              type="number"
              class="form-control"
              name="displayOrder"
              id="service-offering-displayOrder"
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
              id="service-offering-active"
              data-cy="active"
              :class="{ valid: !v$.active.$invalid, invalid: v$.active.$invalid }"
              v-model="v$.active.$model"
              required
            />
            <label class="form-check-label" for="service-offering-active">{{ t$('blogDevalgasApp.serviceOffering.active') }}</label>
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
<script lang="ts" src="./service-offering-update.component.ts"></script>
