import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import { formatPrice } from '@/custom/composables/format';
import { type IPublicServiceOffering } from '@/custom/model/public.model';
import { type ContactSubject } from '@/shared/model/enumerations/contact-subject.model';

/** Contact subject that matches an offer, used to prefill the contact form. */
export const subjectFor = (offering: Pick<IPublicServiceOffering, 'slug' | 'type'>): keyof typeof ContactSubject => {
  if (offering.type === 'REGIE') return 'REGIE';
  if (/vitrine/i.test(offering.slug)) return 'SITE_VITRINE';
  if (/app/i.test(offering.slug)) return 'APPLICATION_WEB';
  return 'SERVICE';
};

/** Fixed-price offer set as a specimen sheet (CTD 1 F.2.3). */
export default defineComponent({
  name: 'OfferSpecimenCard',
  components: { DvButton },
  props: {
    offering: { type: Object as PropType<IPublicServiceOffering>, required: true },
    subject: { type: String as PropType<keyof typeof ContactSubject>, default: undefined },
  },
  setup(props) {
    const { t, locale } = useI18n();
    const price = computed(() =>
      props.offering.priceFrom != null ? formatPrice(props.offering.priceFrom, props.offering.currency, locale.value) : null,
    );
    const priceLabel = computed(() => props.offering.priceLabel || t('custom.home.services.forfait.onQuote'));
    const contact = computed(() => ({ name: 'Home', hash: '#contact', query: { subject: props.subject ?? subjectFor(props.offering) } }));
    return { t$: t, price, priceLabel, contact };
  },
});
