import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ServiceOfferingDetails from './service-offering-details.vue';

type ServiceOfferingDetailsComponentType = InstanceType<typeof ServiceOfferingDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const serviceOfferingSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('ServiceOffering Management Detail Component', () => {
    let serviceOfferingServiceStub: any;
    let mountOptions: MountingOptions<ServiceOfferingDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      serviceOfferingServiceStub = {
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
          serviceOfferingService: () => serviceOfferingServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        serviceOfferingServiceStub.find.mockResolvedValue(serviceOfferingSample);
        route = {
          params: {
            serviceOfferingId: `${123}`,
          },
        };
        const wrapper = shallowMount(ServiceOfferingDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.serviceOffering).toMatchObject(serviceOfferingSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        serviceOfferingServiceStub.find.mockResolvedValue(serviceOfferingSample);
        const wrapper = shallowMount(ServiceOfferingDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
