import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import TechnologyService from '@/entities/technology/technology.service';
import { useAlertService } from '@/shared/alert/alert.service';
import { useValidation } from '@/shared/composables';
import useDataUtils from '@/shared/data/data-utils.service';
import { ProjectStatus } from '@/shared/model/enumerations/project-status.model';
import { type IProject, Project } from '@/shared/model/project.model';
import { type ITechnology } from '@/shared/model/technology.model';

import ProjectService from './project.service';

export default defineComponent({
  name: 'ProjectUpdate',
  setup() {
    const projectService = inject('projectService', () => new ProjectService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const project: Ref<IProject> = ref(new Project());

    const technologyService = inject('technologyService', () => new TechnologyService());

    const technologies: Ref<ITechnology[]> = ref([]);
    const projectStatusValues: Ref<string[]> = ref(Object.keys(ProjectStatus));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveProject = async projectId => {
      try {
        const res = await projectService().find(projectId);
        project.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.projectId) {
      retrieveProject(route.params.projectId);
    }

    const initRelationships = () => {
      technologyService()
        .retrieve()
        .then(res => {
          technologies.value = res.data;
        });
    };

    initRelationships();

    const dataUtils = useDataUtils();

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      title: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 180 }).toString(), 180),
      },
      slug: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 200 }).toString(), 200),
      },
      summary: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      contentMd: {},
      contentHtml: {},
      coverPath: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      demoUrl: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      sourceCodeUrl: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      status: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      featured: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      startDate: {},
      endDate: {},
      displayOrder: {
        integer: validations.integer(t$('entity.validation.number').toString()),
        min: validations.minValue(t$('entity.validation.min', { min: 0 }).toString(), 0),
      },
      technologieses: {},
    };
    const v$ = useVuelidate(validationRules, project as any);
    v$.value.$validate();

    return {
      projectService,
      alertService,
      project,
      previousState,
      projectStatusValues,
      isSaving,
      currentLanguage,
      technologies,
      ...dataUtils,
      v$,
      t$,
    };
  },
  created(): void {
    this.project.technologieses = [];
  },
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.project.id) {
        this.projectService()
          .update(this.project)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.project.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.projectService()
          .create(this.project)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.project.created', { param: param.id }).toString());
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      }
    },

    getSelected(selectedVals, option, pkField = 'id'): any {
      if (selectedVals) {
        return selectedVals.find(value => option[pkField] === value[pkField]) ?? option;
      }
      return option;
    },
  },
});
