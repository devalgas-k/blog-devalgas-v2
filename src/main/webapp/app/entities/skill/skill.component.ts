import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import { type ISkill } from '@/shared/model/skill.model';

import SkillService from './skill.service';

export default defineComponent({
  name: 'Skill',
  setup() {
    const { t: t$ } = useI18n();
    const skillService = inject('skillService', () => new SkillService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const skills: Ref<ISkill[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveSkills = async () => {
      isFetching.value = true;
      try {
        const res = await skillService().retrieve();
        skills.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveSkills();
    };

    onMounted(async () => {
      await retrieveSkills();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: ISkill) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeSkill = async () => {
      try {
        await skillService().delete(removeId.value);
        const message = t$('blogDevalgasApp.skill.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveSkills();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      skills,
      handleSyncList,
      isFetching,
      retrieveSkills,
      clear,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeSkill,
      t$,
    };
  },
});
