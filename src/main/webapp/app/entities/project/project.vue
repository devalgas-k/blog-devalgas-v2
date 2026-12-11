<template>
  <div>
    <h2 id="page-heading" data-cy="ProjectHeading">
      <span id="project">{{ t$('blogDevalgasApp.project.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.project.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'ProjectCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-project"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.project.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && projects?.length === 0">
      <span>{{ t$('blogDevalgasApp.project.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="projects?.length > 0">
      <table class="table table-striped" aria-describedby="projects">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.title') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.slug') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.summary') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.contentMd') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.contentHtml') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.coverPath') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.demoUrl') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.sourceCodeUrl') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.status') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.featured') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.startDate') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.endDate') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.displayOrder') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.project.technologies') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="project in projects" :key="project.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'ProjectView', params: { projectId: project.id } }">{{ project.id }}</router-link>
            </td>
            <td>{{ project.title }}</td>
            <td>{{ project.slug }}</td>
            <td>{{ project.summary }}</td>
            <td>{{ project.contentMd }}</td>
            <td>{{ project.contentHtml }}</td>
            <td>{{ project.coverPath }}</td>
            <td>{{ project.demoUrl }}</td>
            <td>{{ project.sourceCodeUrl }}</td>
            <td>{{ t$('blogDevalgasApp.ProjectStatus.' + project.status) }}</td>
            <td>{{ project.featured }}</td>
            <td>{{ project.startDate }}</td>
            <td>{{ project.endDate }}</td>
            <td>{{ project.displayOrder }}</td>
            <td>
              <span v-for="(technologies, i) in project.technologieses" :key="technologies.id"
                >{{ i > 0 ? ', ' : '' }}
                <router-link class="form-control-static" :to="{ name: 'TechnologyView', params: { technologyId: technologies.id } }">{{
                  technologies.name
                }}</router-link>
              </span>
            </td>
            <td class="text-end">
              <div class="btn-group">
                <router-link :to="{ name: 'ProjectView', params: { projectId: project.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link :to="{ name: 'ProjectEdit', params: { projectId: project.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(project)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.project.delete.question" data-cy="projectDeleteDialogHeading">{{ t$('entity.delete.title') }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-project-heading">{{ t$('blogDevalgasApp.project.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-project"
            data-cy="entityConfirmDeleteButton"
            @click="removeProject"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./project.component.ts"></script>
