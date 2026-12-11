import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';
import dayjs from 'dayjs';

import AlertService from '@/shared/alert/alert.service';
import { DATE_TIME_LONG_FORMAT } from '@/shared/composables/date-format';

import CookieConsentUpdate from './cookie-consent-update.vue';

type CookieConsentUpdateComponentType = InstanceType<typeof CookieConsentUpdate>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const cookieConsentSample = { id: 123 };

describe('Component Tests', () => {
  let mountOptions: MountingOptions<CookieConsentUpdateComponentType>['global'];
  let alertService: AlertService;

  describe('CookieConsent Management Update Component', () => {
    let comp: CookieConsentUpdateComponentType;
    let cookieConsentServiceStub: any;

    beforeEach(() => {
      route = {};
      cookieConsentServiceStub = {
        retrieve: vi.fn(),
        find: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      };
      cookieConsentServiceStub.retrieve.mockResolvedValueOnce([]);

      alertService = new AlertService({
        i18n: { t: vi.fn() } as any,
        toast: {
          create: vi.fn(),
        } as any,
      });

      mountOptions = {
        stubs: {
          'font-awesome-icon': true,
          'b-input-group': true,
          'b-input-group-prepend': true,
          'b-form-datepicker': true,
          'b-form-input': true,
        },
        provide: {
          alertService,
          cookieConsentService: () => cookieConsentServiceStub,
        },
      };
    });

    afterEach(() => {
      vi.resetAllMocks();
    });

    describe('load', () => {
      beforeEach(() => {
        const wrapper = shallowMount(CookieConsentUpdate, { global: mountOptions });
        comp = wrapper.vm;
      });
      it('Should convert date from string', () => {
        // GIVEN
        const date = new Date('2019-10-15T11:42:02Z');

        // WHEN
        const convertedDate = comp.convertDateTimeFromServer(date);

        // THEN
        expect(convertedDate).toEqual(dayjs(date).format(DATE_TIME_LONG_FORMAT));
      });

      it('Should not convert date if date is not present', () => {
        expect(comp.convertDateTimeFromServer(null)).toBeNull();
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', async () => {
        // GIVEN
        const wrapper = shallowMount(CookieConsentUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.cookieConsent = cookieConsentSample;
        cookieConsentServiceStub.update.mockResolvedValue(cookieConsentSample);

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(cookieConsentServiceStub.update).toHaveBeenCalledWith(cookieConsentSample);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', async () => {
        // GIVEN
        const entity = {};
        cookieConsentServiceStub.create.mockResolvedValue(entity);
        const wrapper = shallowMount(CookieConsentUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.cookieConsent = entity;

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(cookieConsentServiceStub.create).toHaveBeenCalledWith(entity);
        expect(comp.isSaving).toEqual(false);
      });
    });

    describe('Before route enter', () => {
      it('Should retrieve data', async () => {
        // GIVEN
        cookieConsentServiceStub.find.mockResolvedValue(cookieConsentSample);
        cookieConsentServiceStub.retrieve.mockResolvedValue([cookieConsentSample]);

        // WHEN
        route = {
          params: {
            cookieConsentId: `${cookieConsentSample.id}`,
          },
        };
        const wrapper = shallowMount(CookieConsentUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(comp.cookieConsent).toMatchObject(cookieConsentSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        cookieConsentServiceStub.find.mockResolvedValue(cookieConsentSample);
        const wrapper = shallowMount(CookieConsentUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
