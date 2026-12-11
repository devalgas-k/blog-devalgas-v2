import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat, useValidation } from '@/shared/composables';
import useDataUtils from '@/shared/data/data-utils.service';
import { ContactMessage, type IContactMessage } from '@/shared/model/contact-message.model';
import { ContactMessageStatus } from '@/shared/model/enumerations/contact-message-status.model';
import { ContactSubject } from '@/shared/model/enumerations/contact-subject.model';

import ContactMessageService from './contact-message.service';

export default defineComponent({
  name: 'ContactMessageUpdate',
  setup() {
    const contactMessageService = inject('contactMessageService', () => new ContactMessageService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const contactMessage: Ref<IContactMessage> = ref(new ContactMessage());
    const contactSubjectValues: Ref<string[]> = ref(Object.keys(ContactSubject));
    const contactMessageStatusValues: Ref<string[]> = ref(Object.keys(ContactMessageStatus));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveContactMessage = async contactMessageId => {
      try {
        const res = await contactMessageService().find(contactMessageId);
        res.createdAt = new Date(res.createdAt);
        contactMessage.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.contactMessageId) {
      retrieveContactMessage(route.params.contactMessageId);
    }

    const dataUtils = useDataUtils();

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      name: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 150 }).toString(), 150),
      },
      email: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 254 }).toString(), 254),
      },
      subject: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      message: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      status: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      createdAt: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
    };
    const v$ = useVuelidate(validationRules, contactMessage as any);
    v$.value.$validate();

    return {
      contactMessageService,
      alertService,
      contactMessage,
      previousState,
      contactSubjectValues,
      contactMessageStatusValues,
      isSaving,
      currentLanguage,
      ...dataUtils,
      v$,
      ...useDateFormat({ entityRef: contactMessage }),
      t$,
    };
  },
  created(): void {},
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.contactMessage.id) {
        this.contactMessageService()
          .update(this.contactMessage)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.contactMessage.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.contactMessageService()
          .create(this.contactMessage)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.contactMessage.created', { param: param.id }).toString());
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      }
    },
  },
});
