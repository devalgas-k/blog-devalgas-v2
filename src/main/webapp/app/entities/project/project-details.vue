<template>
  <div class="d-flex justify-content-center">
    <div class="col-8">
      <div v-if="project">
        <h2 class="jh-entity-heading" data-cy="projectDetailsHeading">
          <span>{{ t$('blogDevalgasApp.project.detail.title') }}</span> {{ project.id }}
        </h2>
        <dl class="row-md jh-entity-details">
          <dt>
            <span>{{ t$('blogDevalgasApp.project.title') }}</span>
          </dt>
          <dd>
            <span>{{ project.title }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.slug') }}</span>
          </dt>
          <dd>
            <span>{{ project.slug }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.summary') }}</span>
          </dt>
          <dd>
            <span>{{ project.summary }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.contentMd') }}</span>
          </dt>
          <dd>
            <span>{{ project.contentMd }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.contentHtml') }}</span>
          </dt>
          <dd>
            <span>{{ project.contentHtml }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.coverPath') }}</span>
          </dt>
          <dd>
            <span>{{ project.coverPath }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.demoUrl') }}</span>
          </dt>
          <dd>
            <span>{{ project.demoUrl }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.sourceCodeUrl') }}</span>
          </dt>
          <dd>
            <span>{{ project.sourceCodeUrl }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.status') }}</span>
          </dt>
          <dd>
            <span>{{ t$('blogDevalgasApp.ProjectStatus.' + project.status) }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.featured') }}</span>
          </dt>
          <dd>
            <span>{{ project.featured }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.startDate') }}</span>
          </dt>
          <dd>
            <span>{{ project.startDate }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.endDate') }}</span>
          </dt>
          <dd>
            <span>{{ project.endDate }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.displayOrder') }}</span>
          </dt>
          <dd>
            <span>{{ project.displayOrder }}</span>
          </dd>
          <dt>
            <span>{{ t$('blogDevalgasApp.project.technologies') }}</span>
          </dt>
          <dd>
            <span v-for="(technologies, i) in project.technologieses" :key="technologies.id"
              >{{ i > 0 ? ', ' : '' }}
              <router-link :to="{ name: 'TechnologyView', params: { technologyId: technologies.id } }">{{ technologies.name }}</router-link>
            </span>
          </dd>
        </dl>
        <button type="submit" @click.prevent="previousState()" class="btn btn-info" data-cy="entityDetailsBackButton">
          <font-awesome-icon icon="arrow-left"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.back') }}</span>
        </button>
        <router-link v-if="project.id" :to="{ name: 'ProjectEdit', params: { projectId: project.id } }" custom v-slot="{ navigate }">
          <button @click="navigate" class="btn btn-primary">
            <font-awesome-icon icon="pencil-alt"></font-awesome-icon>&nbsp;<span>{{ t$('entity.action.edit') }}</span>
          </button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./project-details.component.ts"></script>
