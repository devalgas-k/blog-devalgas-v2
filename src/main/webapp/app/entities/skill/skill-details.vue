<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="skill">
        <h2 class="jh-entity-heading" data-cy="skillDetailsHeading">
          <span>{{ t$('blogDevalgasApp.skill.detail.title') }}</span> {{ skill.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.name') }}</span>
          </dt>
          <dd>
            <span>{{ skill.name }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.description') }}</span>
          </dt>
          <dd>
            <span>{{ skill.description }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.category') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.SkillCategory.' + skill.category) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.icon') }}</span>
          </dt>
          <dd>
            <span>{{ skill.icon }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.displayOrder') }}</span>
          </dt>
          <dd>
            <span>{{ skill.displayOrder }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.skill.active') }}</span>
          </dt>
          <dd>
            <span>{{ skill.active }}</span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link v-if="skill.id" :to="{ name: 'SkillEdit', params: { skillId: skill.id } }" custom v-slot="{ navigate }">
          <button @click="navigate" class="btn btn-primary">
            <font-awesome-icon icon="pencil-alt"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.edit') }}</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./skill-details.component.ts"></script>
