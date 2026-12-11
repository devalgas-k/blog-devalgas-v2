<template>
  <div>
    <h2 id="page-heading" data-cy="CookieConsentHeading">
      <span id="cookie-consent">{{ t$('blogDevalgasApp.cookieConsent.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.cookieConsent.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'CookieConsentCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-cookie-consent"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.cookieConsent.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && cookieConsents?.length === 0">
      <span>{{ t$('blogDevalgasApp.cookieConsent.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="cookieConsents?.length > 0">
      <table class="table table-striped" aria-describedby="cookieConsents">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.visitorKey') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.policyVersion') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.analytics') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.action') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.consentAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.cookieConsent.withdrawnAt') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="cookieConsent in cookieConsents" :key="cookieConsent.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'CookieConsentView', params: { cookieConsentId: cookieConsent.id } }">{{
                cookieConsent.id
              }}</router-link>
            </td>
            <td>{{ cookieConsent.visitorKey }}</td>
            <td>{{ cookieConsent.policyVersion }}</td>
            <td>{{ cookieConsent.analytics }}</td>
            <td>{{ t$('blogDevalgasApp.CookieConsentAction.' + cookieConsent.action) }}</td>
            <td>{{ formatDateShort(cookieConsent.consentAt) || '' }}</td>
            <td>{{ formatDateShort(cookieConsent.withdrawnAt) || '' }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link
                  :to="{ name: 'CookieConsentView', params: { cookieConsentId: cookieConsent.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link
                  :to="{ name: 'CookieConsentEdit', params: { cookieConsentId: cookieConsent.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(cookieConsent)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
                  <font-awesome-icon icon="trash"></font-awesome-icon>
                  <span class="d-none d-md-inline">{{ t$('entity.action.delete') }}</span>
                </b-button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <b-modal ref="removeEntity" id="removeEntity">
      <template #title>
        <span id="blogDevalgasApp.cookieConsent.delete.question" data-cy="cookieConsentDeleteDialogHeading">{{
          t$('entity.delete.title')
        }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-cookieConsent-heading">{{ t$('blogDevalgasApp.cookieConsent.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-cookieConsent"
            data-cy="entityConfirmDeleteButton"
            @click="removeCookieConsent"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./cookie-consent.component.ts"></script>
