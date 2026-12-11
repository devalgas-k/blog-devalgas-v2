<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="newsletterSubscription">
        <h2 class="jh-entity-heading" data-cy="newsletterSubscriptionDetailsHeading">
          <span>{{ t$('blogDevalgasApp.newsletterSubscription.detail.title') }}</span> {{ newsletterSubscription.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.email') }}</span>
          </dt>
          <dd>
            <span>{{ newsletterSubscription.email }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.consent') }}</span>
          </dt>
          <dd>
            <span>{{ newsletterSubscription.consent }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.consentAt') }}</span>
          </dt>
          <dd>
            <span v-if="newsletterSubscription.consentAt">{{ formatDateLong(newsletterSubscription.consentAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.status') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.NewsletterStatus.' + newsletterSubscription.status) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.confirmationToken') }}</span>
          </dt>
          <dd>
            <span>{{ newsletterSubscription.confirmationToken }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.unsubscribeToken') }}</span>
          </dt>
          <dd>
            <span>{{ newsletterSubscription.unsubscribeToken }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.createdAt') }}</span>
          </dt>
          <dd>
            <span v-if="newsletterSubscription.createdAt">{{ formatDateLong(newsletterSubscription.createdAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.confirmedAt') }}</span>
          </dt>
          <dd>
            <span v-if="newsletterSubscription.confirmedAt">{{ formatDateLong(newsletterSubscription.confirmedAt) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.newsletterSubscription.unsubscribedAt') }}</span>
          </dt>
          <dd>
            <span v-if="newsletterSubscription.unsubscribedAt">{{ formatDateLong(newsletterSubscription.unsubscribedAt) }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="newsletterSubscription.id"
          :to="{ name: 'NewsletterSubscriptionEdit', params: { newsletterSubscriptionId: newsletterSubscription.id } }"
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

<script lang="ts" src="./newsletter-subscription-details.component.ts"></script>
