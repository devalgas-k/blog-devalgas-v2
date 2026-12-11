<template>
  <div>
    <h2 id="page-heading" data-cy="ContactMessageHeading">
      <span id="contact-message">{{ t$('blogDevalgasApp.contactMessage.home.title') }}</span>
      <div class="d-flex justify-content-end">
        <button class="btn btn-info me-2" @click="handleSyncList" :disabled="isFetching">
          <font-awesome-icon icon="sync" :spin="isFetching"></font-awesome-icon>
          <span>{{ t$('blogDevalgasApp.contactMessage.home.refreshListLabel') }}</span>
        </button>
        <router-link :to="{ name: 'ContactMessageCreate' }" custom v-slot="{ navigate }">
          <button
            @click="navigate"
            id="jh-create-entity"
            data-cy="entityCreateButton"
            class="btn btn-primary jh-create-entity create-contact-message"
          >
            <font-awesome-icon icon="plus"></font-awesome-icon>
            <span>{{ t$('blogDevalgasApp.contactMessage.home.createLabel') }}</span>
          </button>
        </router-link>
      </div>
    </h2>
    <br />
    <div class="alert alert-warning" v-if="!isFetching && contactMessages?.length === 0">
      <span>{{ t$('blogDevalgasApp.contactMessage.home.notFound') }}</span>
    </div>
    <div class="table-responsive" v-if="contactMessages?.length > 0">
      <table class="table table-striped" aria-describedby="contactMessages">
        <thead>
          <tr>
            <th scope="col">
              <span>{{ t$('global.field.id') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.name') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.email') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.subject') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.message') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.status') }}</span>
            </th>
            <th scope="col">
              <span>{{ t$('blogDevalgasApp.contactMessage.createdAt') }}</span>
            </th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="contactMessage in contactMessages" :key="contactMessage.id" data-cy="entityTable">
            <td>
              <router-link :to="{ name: 'ContactMessageView', params: { contactMessageId: contactMessage.id } }">{{
                contactMessage.id
              }}</router-link>
            </td>
            <td>{{ contactMessage.name }}</td>
            <td>{{ contactMessage.email }}</td>
            <td>{{ t$('blogDevalgasApp.ContactSubject.' + contactMessage.subject) }}</td>
            <td>{{ contactMessage.message }}</td>
            <td>{{ t$('blogDevalgasApp.ContactMessageStatus.' + contactMessage.status) }}</td>
            <td>{{ formatDateShort(contactMessage.createdAt) || '' }}</td>
            <td class="text-end">
              <div class="btn-group">
                <router-link
                  :to="{ name: 'ContactMessageView', params: { contactMessageId: contactMessage.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-info btn-sm details" data-cy="entityDetailsButton">
                    <font-awesome-icon icon="eye"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.view') }}</span>
                  </button>
                </router-link>
                <router-link
                  :to="{ name: 'ContactMessageEdit', params: { contactMessageId: contactMessage.id } }"
                  custom
                  v-slot="{ navigate }"
                >
                  <button @click="navigate" class="btn btn-primary btn-sm edit" data-cy="entityEditButton">
                    <font-awesome-icon icon="pencil-alt"></font-awesome-icon>
                    <span class="d-none d-md-inline">{{ t$('entity.action.edit') }}</span>
                  </button>
                </router-link>
                <b-button @click="prepareRemove(contactMessage)" variant="danger" class="btn btn-sm" data-cy="entityDeleteButton">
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
        <span id="blogDevalgasApp.contactMessage.delete.question" data-cy="contactMessageDeleteDialogHeading">{{
          t$('entity.delete.title')
        }}</span>
      </template>
      <div class="modal-body">
        <p id="jhi-delete-contactMessage-heading">{{ t$('blogDevalgasApp.contactMessage.delete.question', { id: removeId }) }}</p>
      </div>
      <template #footer>
        <div>
          <button type="button" class="btn btn-secondary" @click="closeDialog()">{{ t$('entity.action.cancel') }}</button>
          <button
            type="button"
            class="btn btn-primary"
            id="jhi-confirm-delete-contactMessage"
            data-cy="entityConfirmDeleteButton"
            @click="removeContactMessage"
          >
            {{ t$('entity.action.delete') }}
          </button>
        </div>
      </template>
    </b-modal>
  </div>
</template>

<script lang="ts" src="./contact-message.component.ts"></script>
