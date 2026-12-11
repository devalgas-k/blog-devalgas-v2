import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ServiceOfferingUpdate from './service-offering-update.vue';

type ServiceOfferingUpdateComponentType = InstanceType<typeof ServiceOfferingUpdate>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const serviceOfferingSample = { id: 123 };

describe('Component Tests', () => {
  let mountOptions: MountingOptions<ServiceOfferingUpdateComponentType>['global'];
  let alertService: AlertService;

  describe('ServiceOffering Management Update Component', () => {
    let comp: ServiceOfferingUpdateComponentType;
    let serviceOfferingServiceStub: any;

    beforeEach(() => {
      route = {};
      serviceOfferingServiceStub = {
        retrieve: vi.fn(),
        find: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      };
      serviceOfferingServiceStub.retrieve.mockResolvedValueOnce([]);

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
          serviceOfferingService: () => serviceOfferingServiceStub,
        },
      };
    });

    afterEach(() => {
      vi.resetAllMocks();
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', async () => {
        // GIVEN
        const wrapper = shallowMount(ServiceOfferingUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.serviceOffering = serviceOfferingSample;
        serviceOfferingServiceStub.update.mockResolvedValue(serviceOfferingSample);

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(serviceOfferingServiceStub.update).toHaveBeenCalledWith(serviceOfferingSample);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', async () => {
        // GIVEN
        const entity = {};
        serviceOfferingServiceStub.create.mockResolvedValue(entity);
        const wrapper = shallowMount(ServiceOfferingUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.serviceOffering = entity;

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(serviceOfferingServiceStub.create).toHaveBeenCalledWith(entity);
        expect(comp.isSaving).toEqual(false);
      });
    });

    describe('Before route enter', () => {
      it('Should retrieve data', async () => {
        // GIVEN
        serviceOfferingServiceStub.find.mockResolvedValue(serviceOfferingSample);
        serviceOfferingServiceStub.retrieve.mockResolvedValue([serviceOfferingSample]);

        // WHEN
        route = {
          params: {
            serviceOfferingId: `${serviceOfferingSample.id}`,
          },
        };
        const wrapper = shallowMount(ServiceOfferingUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(comp.serviceOffering).toMatchObject(serviceOfferingSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        serviceOfferingServiceStub.find.mockResolvedValue(serviceOfferingSample);
        const wrapper = shallowMount(ServiceOfferingUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
