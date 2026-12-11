import { computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import { isSubject } from '@/custom/components/home/contact-form-ext.component';
import ContactFormExt from '@/custom/components/home/contact-form-ext.vue';

/** Contact (CTD 1 F.2.5). `?subject=` prefills the form. The e-mail line stays hidden until Devalgas provides one. */
export default defineComponent({
  name: 'ContactSectionExt',
  components: { ContactFormExt },
  setup() {
    const { t } = useI18n();
    const route = useRoute();
    const subject = computed(() => (isSubject(route.query.subject) ? route.query.subject : null));
    const email = computed(() => t('custom.home.contact.email').trim());
    return { t$: t, subject, email };
  },
});
