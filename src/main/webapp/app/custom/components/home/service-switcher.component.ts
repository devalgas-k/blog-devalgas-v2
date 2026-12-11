import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvTabs from '@/custom/components/base/dv-tabs.vue';
import { type IPublicServiceOffering } from '@/custom/model/public.model';

import OfferSpecimenCard from './offer-specimen-card.vue';
import { asMessageList } from '@/custom/composables/message-list';

export type ServiceMode = 'regie' | 'forfait';

/** Régie / Forfait switch (CTD 1 F.2.3). The parent keeps the URL hash in sync. */
export default defineComponent({
  name: 'ServiceSwitcher',
  components: { DvButton, DvTabs, OfferSpecimenCard },
  props: {
    offerings: { type: Array as PropType<IPublicServiceOffering[]>, required: true },
    modelValue: { type: String as PropType<ServiceMode>, default: 'regie' },
  },
  emits: ['update:modelValue'],
  setup(props) {
    const { t, tm, rt } = useI18n();
    const tabs = computed(() => [
      { id: 'regie', label: t('custom.home.services.tabs.regie') },
      { id: 'forfait', label: t('custom.home.services.tabs.forfait') },
    ]);
    const regieItems = computed(() => asMessageList<unknown>(tm('custom.home.services.regie.items')).map(item => rt(item as never)));
    const forfaitOfferings = computed(() => props.offerings.filter(offering => offering.type === 'FORFAIT'));
    return { t$: t, tabs, regieItems, forfaitOfferings };
  },
});
