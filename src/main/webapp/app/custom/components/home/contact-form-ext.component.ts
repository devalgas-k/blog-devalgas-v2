import { type PropType, computed, defineComponent, nextTick, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { useVuelidate } from '@vuelidate/core';
import { helpers, maxLength, minLength, required, sameAs } from '@vuelidate/validators';
import axios from 'axios';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvCheckbox from '@/custom/components/base/dv-checkbox.vue';
import DvField from '@/custom/components/base/dv-field.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import { type IContactRequest } from '@/custom/model/public.model';
import ContactExtService from '@/custom/services/contact-ext.service';
import { ContactSubject } from '@/shared/model/enumerations/contact-subject.model';

/** Same rule as ContactRequestExtDTO and the JDL. */
export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error';
type SubjectKey = keyof typeof ContactSubject;
const SUBJECTS = Object.keys(ContactSubject) as SubjectKey[];

export const isSubject = (value: unknown): value is SubjectKey => typeof value === 'string' && SUBJECTS.includes(value as SubjectKey);

/** Contact form (CTD 1 F.2.5): validation on blur then live, honeypot, 429 handling, input kept on error. */
export default defineComponent({
  name: 'ContactFormExt',
  components: { DvButton, DvCheckbox, DvField, DvStateMessage },
  props: {
    initialSubject: { type: String as PropType<SubjectKey | null>, default: null },
  },
  setup(props) {
    const { t } = useI18n();
    const service = new ContactExtService();
    const status = ref<ContactFormStatus>('idle');
    const errorMessage = ref('');
    const showSummary = ref(false);
    const sentName = ref('');
    const formEl = ref<HTMLFormElement | null>(null);
    const successRef = ref<{ focus: () => void } | null>(null);
    const summaryRef = ref<{ focus: () => void } | null>(null);

    const blank = (): IContactRequest => ({
      name: '',
      email: '',
      subject: (isSubject(props.initialSubject) ? props.initialSubject : '') as SubjectKey,
      message: '',
      consent: false,
      website: '',
    });
    const form = reactive<IContactRequest>(blank());

    watch(
      () => props.initialSubject,
      value => {
        if (isSubject(value)) form.subject = value;
      },
    );

    const msg = {
      required: () => t('custom.validation.required'),
      min: (min: number) => t('custom.validation.minLength', { min }),
      max: (max: number) => t('custom.validation.maxLength', { max }),
    };
    const rules = computed(() => ({
      name: {
        required: helpers.withMessage(msg.required, required),
        minLength: helpers.withMessage(() => msg.min(2), minLength(2)),
        maxLength: helpers.withMessage(() => msg.max(150), maxLength(150)),
      },
      email: {
        required: helpers.withMessage(msg.required, required),
        email: helpers.withMessage(() => t('custom.validation.email'), helpers.regex(EMAIL_PATTERN)),
        maxLength: helpers.withMessage(() => msg.max(254), maxLength(254)),
      },
      subject: { required: helpers.withMessage(msg.required, required) },
      message: {
        required: helpers.withMessage(msg.required, required),
        minLength: helpers.withMessage(() => msg.min(20), minLength(20)),
        maxLength: helpers.withMessage(() => msg.max(5000), maxLength(5000)),
      },
      consent: { checked: helpers.withMessage(() => t('custom.validation.consent'), sameAs(true)) },
    }));
    const v$ = useVuelidate(rules, form, { $autoDirty: true });

    const errorOf = (field: 'name' | 'email' | 'subject' | 'message' | 'consent') => {
      const entry = v$.value[field];
      return entry.$error ? String(entry.$errors[0]?.$message ?? '') : undefined;
    };

    const subjectOptions = computed(() => SUBJECTS.map(key => ({ value: key, label: t(`blogDevalgasApp.ContactSubject.${key}`) })));

    const submit = async () => {
      errorMessage.value = '';
      const valid = await v$.value.$validate();
      if (!valid) {
        showSummary.value = true;
        await nextTick();
        formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
        return;
      }
      showSummary.value = false;
      status.value = 'submitting';
      try {
        await service.send({ ...form });
        sentName.value = form.name;
        status.value = 'success';
        await nextTick();
        successRef.value?.focus();
      } catch (error) {
        status.value = 'error';
        errorMessage.value =
          axios.isAxiosError(error) && error.response?.status === 429
            ? t('custom.home.contact.form.rateLimited')
            : t('custom.home.contact.form.network');
        await nextTick();
        summaryRef.value?.focus();
      }
    };

    const reset = () => {
      Object.assign(form, blank());
      v$.value.$reset();
      status.value = 'idle';
    };

    return {
      t$: t,
      form,
      status,
      errorMessage,
      showSummary,
      sentName,
      formEl,
      successRef,
      summaryRef,
      subjectOptions,
      errorOf,
      v$,
      submit,
      reset,
    };
  },
});
