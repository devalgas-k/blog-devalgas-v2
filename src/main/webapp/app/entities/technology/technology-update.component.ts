import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import ProjectService from '@/entities/project/project.service';
import { useAlertService } from '@/shared/alert/alert.service';
import { useValidation } from '@/shared/composables';
import { TechnologyCategory } from '@/shared/model/enumerations/technology-category.model';
import { type IProject } from '@/shared/model/project.model';
import { type ITechnology, Technology } from '@/shared/model/technology.model';

import TechnologyService from './technology.service';

export default defineComponent({
  name: 'TechnologyUpdate',
  setup() {
    const technologyService = inject('technologyService', () => new TechnologyService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const technology: Ref<ITechnology> = ref(new Technology());

    const projectService = inject('projectService', () => new ProjectService());

    const projects: Ref<IProject[]> = ref([]);
    const technologyCategoryValues: Ref<string[]> = ref(Object.keys(TechnologyCategory));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveTechnology = async technologyId => {
      try {
        const res = await technologyService().find(technologyId);
        technology.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.technologyId) {
      retrieveTechnology(route.params.technologyId);
    }

    const initRelationships = () => {
      projectService()
        .retrieve()
        .then(res => {
          projects.value = res.data;
        });
    };

    initRelationships();

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      name: {
        required: validations.required(t$('entity.validation.required').toString()),
        minLength: validations.minLength(t$('entity.validation.minlength', { min: 2 }).toString(), 2),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 100 }).toString(), 100),
      },
      category: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      logoPath: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      websiteUrl: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 500 }).toString(), 500),
      },
      displayOrder: {
        integer: validations.integer(t$('entity.validation.number').toString()),
        min: validations.minValue(t$('entity.validation.min', { min: 0 }).toString(), 0),
      },
      active: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      projectses: {},
    };
    const v$ = useVuelidate(validationRules, technology as any);
    v$.value.$validate();

    return {
      technologyService,
      alertService,
      technology,
      previousState,
      technologyCategoryValues,
      isSaving,
      currentLanguage,
      projects,
      v$,
      t$,
    };
  },
  created(): void {
    this.technology.projectses = [];
  },
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.technology.id) {
        this.technologyService()
          .update(this.technology)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.technology.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.technologyService()
          .create(this.technology)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.technology.created', { param: param.id }).toString());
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
