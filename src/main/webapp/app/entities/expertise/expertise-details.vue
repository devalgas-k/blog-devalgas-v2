<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="expertise">
        <h2 class="jh-entity-heading" data-cy="expertiseDetailsHeading">
          <span>{{ t$('blogDevalgasApp.expertise.detail.title') }}</span> {{ expertise.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.title') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.title }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.slug') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.slug }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.description') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.description }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.icon') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.icon }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.displayOrder') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.displayOrder }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.expertise.active') }}</span>
          </dt>
          <dd>
            <span>{{ expertise.active }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="expertise.id"
          :to="{ name: 'ExpertiseEdit', params: { expertiseId: expertise.id } }"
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

<script lang="ts" src="./expertise-details.component.ts"></script>
