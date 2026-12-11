<template>
  <div>
    <h2 id="page-heading" data-cy="SkillHeading">
      <span id="skill">{{ t$('blogDevalgasApp.skill.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.skill.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'SkillCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-skill"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.skill.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && skills?.length === 0">
      <span>{{ t$('blogDevalgasApp.skill.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="skills?.length > 0">
      <table class="table table-striped" aria-describedby="skills">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.name') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.description') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.category') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.icon') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.displayOrder') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.skill.active') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="skill in skills" :key="skill.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'SkillView', params: { skillId: skill.id } }">{{ skill.id }}</router-link>
            </td>
            <td>{{ skill.name }}</td>
            <td>{{ skill.description }}</td>
            <td>{{ t$('blogDevalgasApp.SkillCategory.' + skill.category) }}</td>
            <td>{{ skill.icon }}</td>
            <td>{{ skill.displayOrder }}</td>
            <td>{{ skill.active }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link :to="{ name: 'SkillView', params: { skillId: skill.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link :to="{ name: 'SkillEdit', params: { skillId: skill.id } }" custom v-slot="{ navigate }">
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(skill)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.skill.delete.question" data-cy="skillDeleteDialogHeading">{{ t$('entity.delete.title') }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-skill-heading">{{ t$('blogDevalgasApp.skill.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-skill"
            data-cy="entityConfirmDeleteButton"
            @click="removeSkill"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./skill.component.ts"></script>
