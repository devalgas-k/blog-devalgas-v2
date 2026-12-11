import { type Ref, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAlertService } from '@/shared/alert/alert.service';
import { type ITechnology } from '@/shared/model/technology.model';

import TechnologyService from './technology.service';

export default defineComponent({
  name: 'TechnologyDetails',
  setup() {
    const technologyService = inject('technologyService', () => new TechnologyService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);
    const technology: Ref<ITechnology> = ref({});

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

    return {
      technology,

      previousState,
      t$: useI18n().t,
    };
  },
});
