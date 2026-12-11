import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import TechnologyUpdate from './technology-update.vue';

type TechnologyUpdateComponentType = InstanceType<typeof TechnologyUpdate>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const technologySample = { id: 123 };

describe('Component Tests', () => {
  let mountOptions: MountingOptions<TechnologyUpdateComponentType>['global'];
  let alertService: AlertService;

  describe('Technology Management Update Component', () => {
    let comp: TechnologyUpdateComponentType;
    let technologyServiceStub: any;

    beforeEach(() => {
      route = {};
      technologyServiceStub = {
        retrieve: vi.fn(),
        find: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      };
      technologyServiceStub.retrieve.mockResolvedValueOnce([]);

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
          technologyService: () => technologyServiceStub,
          projectService: () => ({
            retrieve: vi.fn().mockResolvedValue({}),
          }),
        },
      };
    });

    afterEach(() => {
      vi.resetAllMocks();
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', async () => {
        // GIVEN
        const wrapper = shallowMount(TechnologyUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.technology = technologySample;
        technologyServiceStub.update.mockResolvedValue(technologySample);

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(technologyServiceStub.update).toHaveBeenCalledWith(technologySample);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', async () => {
        // GIVEN
        const entity = {};
        technologyServiceStub.create.mockResolvedValue(entity);
        const wrapper = shallowMount(TechnologyUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.technology = entity;

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(technologyServiceStub.create).toHaveBeenCalledWith(entity);
        expect(comp.isSaving).toEqual(false);
      });
    });

    describe('Before route enter', () => {
      it('Should retrieve data', async () => {
        // GIVEN
        technologyServiceStub.find.mockResolvedValue(technologySample);
        technologyServiceStub.retrieve.mockResolvedValue([technologySample]);

        // WHEN
        route = {
          params: {
            technologyId: `${technologySample.id}`,
          },
        };
        const wrapper = shallowMount(TechnologyUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(comp.technology).toMatchObject(technologySample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        technologyServiceStub.find.mockResolvedValue(technologySample);
        const wrapper = shallowMount(TechnologyUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
