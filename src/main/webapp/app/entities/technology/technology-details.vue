<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="technology">
        <h2 class="jh-entity-heading" data-cy="technologyDetailsHeading">
          <span>{{ t$('blogDevalgasApp.technology.detail.title') }}</span> {{ technology.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.name') }}</span>
          </dt>
          <dd>
            <span>{{ technology.name }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.category') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.TechnologyCategory.' + technology.category) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.logoPath') }}</span>
          </dt>
          <dd>
            <span>{{ technology.logoPath }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.websiteUrl') }}</span>
          </dt>
          <dd>
            <span>{{ technology.websiteUrl }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.displayOrder') }}</span>
          </dt>
          <dd>
            <span>{{ technology.displayOrder }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.active') }}</span>
          </dt>
          <dd>
            <span>{{ technology.active }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.technology.projects') }}</span>
          </dt>
          <dd>
            <span v-for="(projects, i) in technology.projectses" :key="projects.id"
              >{{ i > 0 ? ', ' : '' }}
              <router-link :to="{ name: 'ProjectView', params: { projectId: projects.id } }">{{ projects.id }}</router-link>
            </span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link
          v-if="technology.id"
          :to="{ name: 'TechnologyEdit', params: { technologyId: technology.id } }"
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

<script lang="ts" src="./technology-details.component.ts"></script>
