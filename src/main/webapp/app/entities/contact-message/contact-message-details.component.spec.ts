import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ContactMessageDetails from './contact-message-details.vue';

type ContactMessageDetailsComponentType = InstanceType<typeof ContactMessageDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const contactMessageSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('ContactMessage Management Detail Component', () => {
    let contactMessageServiceStub: any;
    let mountOptions: MountingOptions<ContactMessageDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      contactMessageServiceStub = {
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
          contactMessageService: () => contactMessageServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        contactMessageServiceStub.find.mockResolvedValue(contactMessageSample);
        route = {
          params: {
            contactMessageId: `${123}`,
          },
        };
        const wrapper = shallowMount(ContactMessageDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.contactMessage).toMatchObject(contactMessageSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        contactMessageServiceStub.find.mockResolvedValue(contactMessageSample);
        const wrapper = shallowMount(ContactMessageDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
