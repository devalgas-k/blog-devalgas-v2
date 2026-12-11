<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="serviceOffering">
        <h2 class="jh-entity-heading" data-cy="serviceOfferingDetailsHeading">
          <span>{{ t$('blogDevalgasApp.serviceOffering.detail.title') }}</span> {{ serviceOffering.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.title') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.title }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.slug') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.slug }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.type') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.ServiceType.' + serviceOffering.type) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.description') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.description }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.priceFrom') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.priceFrom }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.currency') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.currency }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.priceLabel') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.priceLabel }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.displayOrder') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.displayOrder }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.serviceOffering.active') }}</span>
          </dt>
          <dd>
            <span>{{ serviceOffering.active }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="serviceOffering.id"
          :to="{ name: 'ServiceOfferingEdit', params: { serviceOfferingId: serviceOffering.id } }"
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

<script lang="ts" src="./service-offering-details.component.ts"></script>
