<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <form name="editForm" novalidate @submit.prevent="save()">
        <h2 id="blogDevalgasApp.newsletterSubscription.home.createOrEditLabel" data-cy="NewsletterSubscriptionCreateUpdateHeading">
          {{ t$('blogDevalgasApp.newsletterSubscription.home.createOrEditLabel') }}
        </h2>
        <div>
          <div class="mb-3" v-if="newsletterSubscription.id">
            <label for="id">{{ t$('global.field.id') }}</label>
            <input type="text" class="form-control" id="id" name="id" v-model="newsletterSubscription.id" readonly />
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-email">{{
              t$('blogDevalgasApp.newsletterSubscription.email')
            }}</label>
            <input
              type="text"
              class="form-control"
              name="email"
              id="newsletter-subscription-email"
              data-cy="email"
              :class="{ valid: !v$.email.$invalid, invalid: v$.email.$invalid }"
              v-model="v$.email.$model"
              required
            />
            <div v-if="v$.email.$anyDirty && v$.email.$invalid">
              <small class="form-text text-danger" v-for="error of v$.email.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3 form-check">
            <input
              type="checkbox"
              class="form-check-input"
              name="consent"
              id="newsletter-subscription-consent"
              data-cy="consent"
              :class="{ valid: !v$.consent.$invalid, invalid: v$.consent.$invalid }"
              v-model="v$.consent.$model"
              required
            />
            <label class="form-check-label" for="newsletter-subscription-consent">{{
              t$('blogDevalgasApp.newsletterSubscription.consent')
            }}</label>
            <div v-if="v$.consent.$anyDirty && v$.consent.$invalid">
              <small class="form-text text-danger" v-for="error of v$.consent.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-consentAt">{{
              t$('blogDevalgasApp.newsletterSubscription.consentAt')
            }}</label>
            <div class="d-flex">
              <input
                id="newsletter-subscription-consentAt"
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
            <label class="form-control-label" for="newsletter-subscription-status">{{
              t$('blogDevalgasApp.newsletterSubscription.status')
            }}</label>
            <select
              class="form-select"
              name="status"
              :class="{ valid: !v$.status.$invalid, invalid: v$.status.$invalid }"
              v-model="v$.status.$model"
              id="newsletter-subscription-status"
              data-cy="status"
              required
            >
              <option
                v-for="newsletterStatus in newsletterStatusValues"
                :key="newsletterStatus"
                :value="newsletterStatus"
                :label="t$('blogDevalgasApp.NewsletterStatus.' + newsletterStatus)"
              >
                {{ newsletterStatus }}
              </option>
            </select>
            <div v-if="v$.status.$anyDirty && v$.status.$invalid">
              <small class="form-text text-danger" v-for="error of v$.status.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-confirmationToken">{{
              t$('blogDevalgasApp.newsletterSubscription.confirmationToken')
            }}</label>
            <input
              type="text"
              class="form-control"
              name="confirmationToken"
              id="newsletter-subscription-confirmationToken"
              data-cy="confirmationToken"
              :class="{ valid: !v$.confirmationToken.$invalid, invalid: v$.confirmationToken.$invalid }"
              v-model="v$.confirmationToken.$model"
              required
            />
            <div v-if="v$.confirmationToken.$anyDirty && v$.confirmationToken.$invalid">
              <small class="form-text text-danger" v-for="error of v$.confirmationToken.$errors" :key="error.$uid">{{
                error.$message
              }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-unsubscribeToken">{{
              t$('blogDevalgasApp.newsletterSubscription.unsubscribeToken')
            }}</label>
            <input
              type="text"
              class="form-control"
              name="unsubscribeToken"
              id="newsletter-subscription-unsubscribeToken"
              data-cy="unsubscribeToken"
              :class="{ valid: !v$.unsubscribeToken.$invalid, invalid: v$.unsubscribeToken.$invalid }"
              v-model="v$.unsubscribeToken.$model"
              required
            />
            <div v-if="v$.unsubscribeToken.$anyDirty && v$.unsubscribeToken.$invalid">
              <small class="form-text text-danger" v-for="error of v$.unsubscribeToken.$errors" :key="error.$uid">{{
                error.$message
              }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-createdAt">{{
              t$('blogDevalgasApp.newsletterSubscription.createdAt')
            }}</label>
            <div class="d-flex">
              <input
                id="newsletter-subscription-createdAt"
                data-cy="createdAt"
                type="datetime-local"
                class="form-control"
                name="createdAt"
                :class="{ valid: !v$.createdAt.$invalid, invalid: v$.createdAt.$invalid }"
                required
                :value="convertDateTimeFromServer(v$.createdAt.$model)"
                @change="updateInstantField('createdAt', $event)"
              />
            </div>
            <div v-if="v$.createdAt.$anyDirty && v$.createdAt.$invalid">
              <small class="form-text text-danger" v-for="error of v$.createdAt.$errors" :key="error.$uid">{{ error.$message }}</small>
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-confirmedAt">{{
              t$('blogDevalgasApp.newsletterSubscription.confirmedAt')
            }}</label>
            <div class="d-flex">
              <input
                id="newsletter-subscription-confirmedAt"
                data-cy="confirmedAt"
                type="datetime-local"
                class="form-control"
                name="confirmedAt"
                :class="{ valid: !v$.confirmedAt.$invalid, invalid: v$.confirmedAt.$invalid }"
                :value="convertDateTimeFromServer(v$.confirmedAt.$model)"
                @change="updateInstantField('confirmedAt', $event)"
              />
            </div>
          </div>
          <div class="mb-3">
            <label class="form-control-label" for="newsletter-subscription-unsubscribedAt">{{
              t$('blogDevalgasApp.newsletterSubscription.unsubscribedAt')
            }}</label>
            <div class="d-flex">
              <input
                id="newsletter-subscription-unsubscribedAt"
                data-cy="unsubscribedAt"
                type="datetime-local"
                class="form-control"
                name="unsubscribedAt"
                :class="{ valid: !v$.unsubscribedAt.$invalid, invalid: v$.unsubscribedAt.$invalid }"
                :value="convertDateTimeFromServer(v$.unsubscribedAt.$model)"
                @change="updateInstantField('unsubscribedAt', $event)"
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
<script lang="ts" src="./newsletter-subscription-update.component.ts"></script>
