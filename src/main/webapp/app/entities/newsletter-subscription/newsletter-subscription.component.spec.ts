import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import NewsletterSubscription from './newsletter-subscription.vue';

type NewsletterSubscriptionComponentType = InstanceType<typeof NewsletterSubscription>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('NewsletterSubscription Management Component', () => {
    let newsletterSubscriptionServiceStub: any;
    let mountOptions: MountingOptions<NewsletterSubscriptionComponentType>['global'];

    beforeEach(() => {
      newsletterSubscriptionServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      newsletterSubscriptionServiceStub.retrieve.mockResolvedValue({ headers: {} });

      alertService = new AlertService({
        i18n: { t: vi.fn() } as any,
        toast: {
          create: vi.fn(),
        } as any,
      });

      mountOptions = {
        stubs: {
          bModal: bModalStub as any,
          'font-awesome-icon': true,
          'b-badge': true,
          'b-button': true,
          'router-link': true,
        },
        directives: {
          'b-modal': {},
        },
        provide: {
          alertService,
          newsletterSubscriptionService: () => newsletterSubscriptionServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        newsletterSubscriptionServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(NewsletterSubscription, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(newsletterSubscriptionServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.newsletterSubscriptions[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: NewsletterSubscriptionComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(NewsletterSubscription, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        newsletterSubscriptionServiceStub.retrieve.mockReset();
        newsletterSubscriptionServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        newsletterSubscriptionServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeNewsletterSubscription();
        await comp.$nextTick(); // clear components

        // THEN
        expect(newsletterSubscriptionServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(newsletterSubscriptionServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
