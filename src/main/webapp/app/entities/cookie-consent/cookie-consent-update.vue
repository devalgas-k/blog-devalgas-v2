<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.cookieConsent.home.createOrEditLabel" data-cy="CookieConsentCreateUpdateHeading">
          {{ t$('blogDevalgasApp.cookieConsent.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="cookieConsent.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="cookieConsent.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="cookie-consent-visitorKey">{{ t$('blogDevalgasApp.cookieConsent.visitorKey') }}</label>
            <input
              type="text"
              class="form-control"
              name="visitorKey"
              id="cookie-consent-visitorKey"
              data-cy="visitorKey"
              :class="{ valid: !v$.visitorKey.$invalid, invalid: v$.visitorKey.$invalid }"
              v-model="v$.visitorKey.$model"
              required
            />
            <div v-if="v$.visitorKey.$anyDirty && v$.visitorKey.$invalid">
              <small class="form-text text-danger" v-for="error of v$.visitorKey.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="cookie-consent-policyVersion">{{
              t$('blogDevalgasApp.cookieConsent.policyVersion')
            }}</label>
            <input
              type="text"
              class="form-control"
              name="policyVersion"
              id="cookie-consent-policyVersion"
              data-cy="policyVersion"
              :class="{ valid: !v$.policyVersion.$invalid, invalid: v$.policyVersion.$invalid }"
              v-model="v$.policyVersion.$model"
              required
            />
            <div v-if="v$.policyVersion.$anyDirty && v$.policyVersion.$invalid">
              <small class="form-text text-danger" v-for="error of v$.policyVersion.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              name="analytics"
              id="cookie-consent-analytics"
              data-cy="analytics"
              :class="{ valid: !v$.analytics.$invalid, invalid: v$.analytics.$invalid }"
              v-model="v$.analytics.$model"
              required
            />
            <label class="form-check-label" for="cookie-consent-analytics">{{ t$('blogDevalgasApp.cookieConsent.analytics') }}</label>
            <div v-if="v$.analytics.$anyDirty && v$.analytics.$invalid">
              <small class="form-text text-danger" v-for="error of v$.analytics.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="cookie-consent-action">{{ t$('blogDevalgasApp.cookieConsent.action') }}</label>
            <select
              class="form-select"
              name="action"
              :class="{ valid: !v$.action.$invalid, invalid: v$.action.$invalid }"
              v-model="v$.action.$model"
              id="cookie-consent-action"
              data-cy="action"
              required
            >
              <option
                v-for="cookieConsentAction in cookieConsentActionValues"
                :key="cookieConsentAction"
                :value="cookieConsentAction"
                :label="t$('blogDevalgasApp.CookieConsentAction.' + cookieConsentAction)"
              >
                {{ cookieConsentAction }}
              </option>
            </select>
            <div v-if="v$.action.$anyDirty && v$.action.$invalid">
              <small class="form-text text-danger" v-for="error of v$.action.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="cookie-consent-consentAt">{{ t$('blogDevalgasApp.cookieConsent.consentAt') }}</label>
            <div class="d-flex">
              <input
                id="cookie-consent-consentAt"
                data-cy="consentAt"
                type="datetime-local"
                class="form-control"
                name="consentAt"
                :class="{ valid: !v$.consentAt.$invalid, invalid: v$.consentAt.$invalid }"
                required
                :value="convertDateTimeFromServer(v$.consentAt.$model)"
                @change="updateInstantField('consentAt', $event)"
              />
            </div>
            <div v-if="v$.consentAt.$anyDirty && v$.consentAt.$invalid">
              <small class="form-text text-danger" v-for="error of v$.consentAt.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="cookie-consent-withdrawnAt">{{ t$('blogDevalgasApp.cookieConsent.withdrawnAt') }}</label>
            <div class="d-flex">
              <input
                id="cookie-consent-withdrawnAt"
                data-cy="withdrawnAt"
                type="datetime-local"
                class="form-control"
                name="withdrawnAt"
                :class="{ valid: !v$.withdrawnAt.$invalid, invalid: v$.withdrawnAt.$invalid }"
                :value="convertDateTimeFromServer(v$.withdrawnAt.$model)"
                @change="updateInstantField('withdrawnAt', $event)"
              />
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
<script lang="ts" src="./cookie-consent-update.component.ts"></script>
