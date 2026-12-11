<template>
  <div>
    <h2 id="page-heading" data-cy="TechnologyHeading">
      <span id="technology">{{ t$('blogDevalgasApp.technology.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.technology.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'TechnologyCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-technology"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.technology.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && technologies?.length === 0">
      <span>{{ t$('blogDevalgasApp.technology.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="technologies?.length > 0">
      <table class="table table-striped" aria-describedby="technologies">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.name') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.category') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.logoPath') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.websiteUrl') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.displayOrder') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.active') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.technology.projects') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="technology in technologies" :key="technology.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'TechnologyView', params: { technologyId: technology.id } }">{{ technology.id }}</router-link>
            </td>
            <td>{{ technology.name }}</td>
            <td>{{ t$('blogDevalgasApp.TechnologyCategory.' + technology.category) }}</td>
            <td>{{ technology.logoPath }}</td>
            <td>{{ technology.websiteUrl }}</td>
            <td>{{ technology.displayOrder }}</td>
            <td>{{ technology.active }}</td>
            <td>
              <span v-for="(projects, i) in technology.projectses" :key="projects.id"
                >{{ i > 0 ? ', ' : '' }}
                <router-link class="form-control-static" :to="{ name: 'ProjectView', params: { projectId: projects.id } }">{{
                  projects.id
                }}</router-link>
              </span>
            </td>
            <td class="text-end">
              <div class="btn-group">
                <router-link :to="{ name: 'TechnologyView', params: { technologyId: technology.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link :to="{ name: 'TechnologyEdit', params: { technologyId: technology.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(technology)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.technology.delete.question" data-cy="technologyDeleteDialogHeading">{{ t$('entity.delete.title') }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-technology-heading">{{ t$('blogDevalgasApp.technology.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-technology"
            data-cy="entityConfirmDeleteButton"
            @click="removeTechnology"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./technology.component.ts"></script>
