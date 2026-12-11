import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IProject } from '@/shared/model/project.model';

import ProjectService from './project.service';

export default defineComponent({
  name: 'Project',
  setup() {
    const { t: t$ } = useI18n();
    const dataUtils = useDataUtils();
    const projectService = inject('projectService', () => new ProjectService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const projects: Ref<IProject[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveProjects = async () => {
      isFetching.value = true;
      try {
        const res = await projectService().retrieve();
        projects.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveProjects();
    };

    onMounted(async () => {
      await retrieveProjects();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: IProject) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeProject = async () => {
      try {
        await projectService().delete(removeId.value);
        const message = t$('blogDevalgasApp.project.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveProjects();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      projects,
      handleSyncList,
      isFetching,
      retrieveProjects,
      clear,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeProject,
      t$,
      ...dataUtils,
    };
  },
});
