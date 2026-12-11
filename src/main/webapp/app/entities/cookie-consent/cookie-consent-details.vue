<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="cookieConsent">
        <h2 class="jh-entity-heading" data-cy="cookieConsentDetailsHeading">
          <span>{{ t$('blogDevalgasApp.cookieConsent.detail.title') }}</span> {{ cookieConsent.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.visitorKey') }}</span>
          </dt>
          <dd>
            <span>{{ cookieConsent.visitorKey }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.policyVersion') }}</span>
          </dt>
          <dd>
            <span>{{ cookieConsent.policyVersion }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.analytics') }}</span>
          </dt>
          <dd>
            <span>{{ cookieConsent.analytics }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.action') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.CookieConsentAction.' + cookieConsent.action) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.consentAt') }}</span>
          </dt>
          <dd>
            <span v-if="cookieConsent.consentAt">{{ formatDateLong(cookieConsent.consentAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.cookieConsent.withdrawnAt') }}</span>
          </dt>
          <dd>
            <span v-if="cookieConsent.withdrawnAt">{{ formatDateLong(cookieConsent.withdrawnAt) }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="cookieConsent.id"
          :to="{ name: 'CookieConsentEdit', params: { cookieConsentId: cookieConsent.id } }"
          custom
          v-slot="{ navigate }"
        >
          <button @click="navigate" class="btn btn-primary">
            <font-awesome-icon icon="pencil-alt"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.edit') }}</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./cookie-consent-details.component.ts"></script>
