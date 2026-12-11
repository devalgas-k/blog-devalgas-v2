<template>
  <div>
    <h2 id="page-heading" data-cy="ExpertiseHeading">
      <span id="expertise">{{ t$('blogDevalgasApp.expertise.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.expertise.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'ExpertiseCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-expertise"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.expertise.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && expertises?.length === 0">
      <span>{{ t$('blogDevalgasApp.expertise.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="expertises?.length > 0">
      <table class="table table-striped" aria-describedby="expertises">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.title') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.slug') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.description') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.icon') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.displayOrder') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.expertise.active') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="expertise in expertises" :key="expertise.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'ExpertiseView', params: { expertiseId: expertise.id } }">{{ expertise.id }}</router-link>
            </td>
            <td>{{ expertise.title }}</td>
            <td>{{ expertise.slug }}</td>
            <td>{{ expertise.description }}</td>
            <td>{{ expertise.icon }}</td>
            <td>{{ expertise.displayOrder }}</td>
            <td>{{ expertise.active }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link :to="{ name: 'ExpertiseView', params: { expertiseId: expertise.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link :to="{ name: 'ExpertiseEdit', params: { expertiseId: expertise.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(expertise)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.expertise.delete.question" data-cy="expertiseDeleteDialogHeading">{{ t$('entity.delete.title') }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-expertise-heading">{{ t$('blogDevalgasApp.expertise.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-expertise"
            data-cy="entityConfirmDeleteButton"
            @click="removeExpertise"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./expertise.component.ts"></script>
