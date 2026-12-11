import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ServiceOffering from './service-offering.vue';

type ServiceOfferingComponentType = InstanceType<typeof ServiceOffering>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('ServiceOffering Management Component', () => {
    let serviceOfferingServiceStub: any;
    let mountOptions: MountingOptions<ServiceOfferingComponentType>['global'];

    beforeEach(() => {
      serviceOfferingServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      serviceOfferingServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          serviceOfferingService: () => serviceOfferingServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        serviceOfferingServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(ServiceOffering, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(serviceOfferingServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.serviceOfferings[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: ServiceOfferingComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(ServiceOffering, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        serviceOfferingServiceStub.retrieve.mockReset();
        serviceOfferingServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        serviceOfferingServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeServiceOffering();
        await comp.$nextTick(); // clear components

        // THEN
        expect(serviceOfferingServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(serviceOfferingServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
