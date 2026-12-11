import { type PropType, defineComponent, nextTick, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvCheckbox from '@/custom/components/base/dv-checkbox.vue';
import DvField from '@/custom/components/base/dv-field.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import { EMAIL_PATTERN } from '@/custom/components/home/contact-form-ext.component';
import NewsletterExtService from '@/custom/services/newsletter-ext.service';

export type NewsletterStatus = 'idle' | 'submitting' | 'success' | 'error';

let uid = 0;

/** Double opt-in newsletter form (CTD 1 F.6). The same success is shown for a new or an existing address. */
export default defineComponent({
  name: 'NewsletterFormExt',
  components: { DvButton, DvCheckbox, DvField, DvStateMessage },
  props: {
    variant: { type: String as PropType<'band' | 'inline'>, default: 'band' },
  },
  setup() {
    const { t } = useI18n();
    const service = new NewsletterExtService();
    const id = `newsletter-${++uid}`;
    const email = ref('');
    const consent = ref(false);
    const emailError = ref<string | undefined>();
    const consentError = ref<string | undefined>();
    const status = ref<NewsletterStatus>('idle');
    const result = ref<{ focus: () => void } | null>(null);

    const validate = () => {
      const value = email.value.trim();
      emailError.value = !value ? t('custom.validation.required') : EMAIL_PATTERN.test(value) ? undefined : t('custom.validation.email');
      consentError.value = consent.value ? undefined : t('custom.validation.consent');
      return !emailError.value && !consentError.value;
    };

    const submit = async (event: Event) => {
      if (!validate()) {
        await nextTick();
        (event.target as HTMLFormElement).querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
        return;
      }
      status.value = 'submitting';
      try {
        await service.subscribe(email.value.trim(), consent.value);
        status.value = 'success';
      } catch {
        status.value = 'error';
      }
      await nextTick();
      result.value?.focus();
    };

    return { t$: t, id, email, consent, emailError, consentError, status, result, submit };
  },
});
