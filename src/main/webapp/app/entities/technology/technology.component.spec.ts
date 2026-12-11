import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import Technology from './technology.vue';

type TechnologyComponentType = InstanceType<typeof Technology>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('Technology Management Component', () => {
    let technologyServiceStub: any;
    let mountOptions: MountingOptions<TechnologyComponentType>['global'];

    beforeEach(() => {
      technologyServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      technologyServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          technologyService: () => technologyServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        technologyServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(Technology, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(technologyServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.technologies[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: TechnologyComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(Technology, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        technologyServiceStub.retrieve.mockReset();
        technologyServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        technologyServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeTechnology();
        await comp.$nextTick(); // clear components

        // THEN
        expect(technologyServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(technologyServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
