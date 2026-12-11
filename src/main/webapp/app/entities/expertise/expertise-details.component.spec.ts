import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ExpertiseDetails from './expertise-details.vue';

type ExpertiseDetailsComponentType = InstanceType<typeof ExpertiseDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const expertiseSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('Expertise Management Detail Component', () => {
    let expertiseServiceStub: any;
    let mountOptions: MountingOptions<ExpertiseDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      expertiseServiceStub = {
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
          expertiseService: () => expertiseServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        expertiseServiceStub.find.mockResolvedValue(expertiseSample);
        route = {
          params: {
            expertiseId: `${123}`,
          },
        };
        const wrapper = shallowMount(ExpertiseDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.expertise).toMatchObject(expertiseSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        expertiseServiceStub.find.mockResolvedValue(expertiseSample);
        const wrapper = shallowMount(ExpertiseDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
