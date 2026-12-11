<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="contactMessage">
        <h2 class="jh-entity-heading" data-cy="contactMessageDetailsHeading">
          <span>{{ t$('blogDevalgasApp.contactMessage.detail.title') }}</span> {{ contactMessage.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.name') }}</span>
          </dt>
          <dd>
            <span>{{ contactMessage.name }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.email') }}</span>
          </dt>
          <dd>
            <span>{{ contactMessage.email }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.subject') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.ContactSubject.' + contactMessage.subject) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.message') }}</span>
          </dt>
          <dd>
            <span>{{ contactMessage.message }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.status') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.ContactMessageStatus.' + contactMessage.status) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.contactMessage.createdAt') }}</span>
          </dt>
          <dd>
            <span v-if="contactMessage.createdAt">{{ formatDateLong(contactMessage.createdAt) }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="contactMessage.id"
          :to="{ name: 'ContactMessageEdit', params: { contactMessageId: contactMessage.id } }"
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

<script lang="ts" src="./contact-message-details.component.ts"></script>
