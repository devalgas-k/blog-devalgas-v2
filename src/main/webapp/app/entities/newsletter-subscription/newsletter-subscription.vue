<template>
  <div>
    <h2 id="page-heading" data-cy="NewsletterSubscriptionHeading">
      <span id="newsletter-subscription">{{ t$('blogDevalgasApp.newsletterSubscription.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.newsletterSubscription.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'NewsletterSubscriptionCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-newsletter-subscription"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && newsletterSubscriptions?.length === 0">
      <span>{{ t$('blogDevalgasApp.newsletterSubscription.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="newsletterSubscriptions?.length > 0">
      <table class="table table-striped" aria-describedby="newsletterSubscriptions">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.email') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.consent') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.consentAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.status') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.confirmationToken') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.unsubscribeToken') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.createdAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.confirmedAt') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.newsletterSubscription.unsubscribedAt') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="newsletterSubscription in newsletterSubscriptions" :key="newsletterSubscription.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'NewsletterSubscriptionView', params: { newsletterSubscriptionId: newsletterSubscription.id } }">{{
                newsletterSubscription.id
              }}</router-link>
            </td>
            <td>{{ newsletterSubscription.email }}</td>
            <td>{{ newsletterSubscription.consent }}</td>
            <td>{{ formatDateShort(newsletterSubscription.consentAt) || '' }}</td>
            <td>{{ t$('blogDevalgasApp.NewsletterStatus.' + newsletterSubscription.status) }}</td>
            <td>{{ newsletterSubscription.confirmationToken }}</td>
            <td>{{ newsletterSubscription.unsubscribeToken }}</td>
            <td>{{ formatDateShort(newsletterSubscription.createdAt) || '' }}</td>
            <td>{{ formatDateShort(newsletterSubscription.confirmedAt) || '' }}</td>
            <td>{{ formatDateShort(newsletterSubscription.unsubscribedAt) || '' }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link
                  :to="{ name: 'NewsletterSubscriptionView', params: { newsletterSubscriptionId: newsletterSubscription.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link
                  :to="{ name: 'NewsletterSubscriptionEdit', params: { newsletterSubscriptionId: newsletterSubscription.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(newsletterSubscription)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.newsletterSubscription.delete.question" data-cy="newsletterSubscriptionDeleteDialogHeading">{{
          t$('entity.delete.title')
        }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-newsletterSubscription-heading">
          {{ t$('blogDevalgasApp.newsletterSubscription.delete.question', { id: removeId }) }}
        </p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-newsletterSubscription"
            data-cy="entityConfirmDeleteButton"
            @click="removeNewsletterSubscription"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./newsletter-subscription.component.ts"></script>
