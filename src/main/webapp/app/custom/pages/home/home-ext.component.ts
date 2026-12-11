import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import { usePageMeta } from '@/custom/composables/use-page-meta';

import AboutSectionExt from './sections/about-section-ext.vue';
import ContactSectionExt from './sections/contact-section-ext.vue';
import ProjectsSectionExt from './sections/projects-section-ext.vue';
import ServicesSectionExt from './sections/services-section-ext.vue';
import SkillsSectionExt from './sections/skills-section-ext.vue';

/** One-page home (CTD 1 F.2): about, skills, services, projects, contact. Anchors are handled by the layout and the sections. */
export default defineComponent({
  name: 'HomeExt',
  components: { AboutSectionExt, SkillsSectionExt, ServicesSectionExt, ProjectsSectionExt, ContactSectionExt },
  setup() {
    const { t } = useI18n();
    usePageMeta(() => ({ title: null, description: t('custom.meta.home') }));
    return {};
  },
});
