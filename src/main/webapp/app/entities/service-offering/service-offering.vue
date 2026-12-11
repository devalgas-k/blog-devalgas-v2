<template>
  <div>
    <h2 id="page-heading" data-cy="ServiceOfferingHeading">
      <span id="service-offering">{{ t$('blogDevalgasApp.serviceOffering.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.serviceOffering.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'ServiceOfferingCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-service-offering"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.serviceOffering.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && serviceOfferings?.length === 0">
      <span>{{ t$('blogDevalgasApp.serviceOffering.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="serviceOfferings?.length > 0">
      <table class="table table-striped" aria-describedby="serviceOfferings">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.title') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.slug') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.type') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.description') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.priceFrom') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.currency') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.priceLabel') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.displayOrder') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.serviceOffering.active') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="serviceOffering in serviceOfferings" :key="serviceOffering.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'ServiceOfferingView', params: { serviceOfferingId: serviceOffering.id } }">{{
                serviceOffering.id
              }}</router-link>
            </td>
            <td>{{ serviceOffering.title }}</td>
            <td>{{ serviceOffering.slug }}</td>
            <td>{{ t$('blogDevalgasApp.ServiceType.' + serviceOffering.type) }}</td>
            <td>{{ serviceOffering.description }}</td>
            <td>{{ serviceOffering.priceFrom }}</td>
            <td>{{ serviceOffering.currency }}</td>
            <td>{{ serviceOffering.priceLabel }}</td>
            <td>{{ serviceOffering.displayOrder }}</td>
            <td>{{ serviceOffering.active }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link
                  :to="{ name: 'ServiceOfferingView', params: { serviceOfferingId: serviceOffering.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link
                  :to="{ name: 'ServiceOfferingEdit', params: { serviceOfferingId: serviceOffering.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(serviceOffering)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.serviceOffering.delete.question" data-cy="serviceOfferingDeleteDialogHeading">{{
          t$('entity.delete.title')
        }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-serviceOffering-heading">{{ t$('blogDevalgasApp.serviceOffering.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-serviceOffering"
            data-cy="entityConfirmDeleteButton"
            @click="removeServiceOffering"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./service-offering.component.ts"></script>
