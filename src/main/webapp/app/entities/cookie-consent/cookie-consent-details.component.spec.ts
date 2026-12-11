import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import CookieConsentDetails from './cookie-consent-details.vue';

type CookieConsentDetailsComponentType = InstanceType<typeof CookieConsentDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const cookieConsentSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('CookieConsent Management Detail Component', () => {
    let cookieConsentServiceStub: any;
    let mountOptions: MountingOptions<CookieConsentDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      cookieConsentServiceStub = {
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
          cookieConsentService: () => cookieConsentServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        cookieConsentServiceStub.find.mockResolvedValue(cookieConsentSample);
        route = {
          params: {
            cookieConsentId: `${123}`,
          },
        };
        const wrapper = shallowMount(CookieConsentDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.cookieConsent).toMatchObject(cookieConsentSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        cookieConsentServiceStub.find.mockResolvedValue(cookieConsentSample);
        const wrapper = shallowMount(CookieConsentDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
