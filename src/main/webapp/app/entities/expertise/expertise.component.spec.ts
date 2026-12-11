import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import Expertise from './expertise.vue';

type ExpertiseComponentType = InstanceType<typeof Expertise>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('Expertise Management Component', () => {
    let expertiseServiceStub: any;
    let mountOptions: MountingOptions<ExpertiseComponentType>['global'];

    beforeEach(() => {
      expertiseServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      expertiseServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          expertiseService: () => expertiseServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        expertiseServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(Expertise, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(expertiseServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.expertises[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: ExpertiseComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(Expertise, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        expertiseServiceStub.retrieve.mockReset();
        expertiseServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        expertiseServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeExpertise();
        await comp.$nextTick(); // clear components

        // THEN
        expect(expertiseServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(expertiseServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
