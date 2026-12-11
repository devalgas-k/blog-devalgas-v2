import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import TechnologyDetails from './technology-details.vue';

type TechnologyDetailsComponentType = InstanceType<typeof TechnologyDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const technologySample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('Technology Management Detail Component', () => {
    let technologyServiceStub: any;
    let mountOptions: MountingOptions<TechnologyDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      technologyServiceStub = {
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
          technologyService: () => technologyServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        technologyServiceStub.find.mockResolvedValue(technologySample);
        route = {
          params: {
            technologyId: `${123}`,
          },
        };
        const wrapper = shallowMount(TechnologyDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.technology).toMatchObject(technologySample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        technologyServiceStub.find.mockResolvedValue(technologySample);
        const wrapper = shallowMount(TechnologyDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
