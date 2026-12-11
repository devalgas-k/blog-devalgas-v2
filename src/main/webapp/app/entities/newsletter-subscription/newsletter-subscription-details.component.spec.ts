import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import NewsletterSubscriptionDetails from './newsletter-subscription-details.vue';

type NewsletterSubscriptionDetailsComponentType = InstanceType<typeof NewsletterSubscriptionDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const newsletterSubscriptionSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('NewsletterSubscription Management Detail Component', () => {
    let newsletterSubscriptionServiceStub: any;
    let mountOptions: MountingOptions<NewsletterSubscriptionDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      newsletterSubscriptionServiceStub = {
        find: vi.fn(),
      };

      alertService = new AlertService({
        i18n: { t: vi.fn() } as any,
        toast: {
          create: vi.fn(),
        } as any,
      });

      mountOptions = {
        stubs: {
          'font-awesome-icon': true,
          'router-link': true,
        },
        provide: {
          alertService,
          newsletterSubscriptionService: () => newsletterSubscriptionServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        newsletterSubscriptionServiceStub.find.mockResolvedValue(newsletterSubscriptionSample);
        route = {
          params: {
            newsletterSubscriptionId: `${123}`,
          },
        };
        const wrapper = shallowMount(NewsletterSubscriptionDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.newsletterSubscription).toMatchObject(newsletterSubscriptionSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        newsletterSubscriptionServiceStub.find.mockResolvedValue(newsletterSubscriptionSample);
        const wrapper = shallowMount(NewsletterSubscriptionDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
