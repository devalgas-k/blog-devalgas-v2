import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import CookieConsent from './cookie-consent.vue';

type CookieConsentComponentType = InstanceType<typeof CookieConsent>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('CookieConsent Management Component', () => {
    let cookieConsentServiceStub: any;
    let mountOptions: MountingOptions<CookieConsentComponentType>['global'];

    beforeEach(() => {
      cookieConsentServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      cookieConsentServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          cookieConsentService: () => cookieConsentServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        cookieConsentServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(CookieConsent, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(cookieConsentServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.cookieConsents[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: CookieConsentComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(CookieConsent, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        cookieConsentServiceStub.retrieve.mockReset();
        cookieConsentServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        cookieConsentServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeCookieConsent();
        await comp.$nextTick(); // clear components

        // THEN
        expect(cookieConsentServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(cookieConsentServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
