import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ProjectUpdate from './project-update.vue';

type ProjectUpdateComponentType = InstanceType<typeof ProjectUpdate>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const projectSample = { id: 123 };

describe('Component Tests', () => {
  let mountOptions: MountingOptions<ProjectUpdateComponentType>['global'];
  let alertService: AlertService;

  describe('Project Management Update Component', () => {
    let comp: ProjectUpdateComponentType;
    let projectServiceStub: any;

    beforeEach(() => {
      route = {};
      projectServiceStub = {
        retrieve: vi.fn(),
        find: vi.fn(),
        update: vi.fn(),
        create: vi.fn(),
      };
      projectServiceStub.retrieve.mockResolvedValueOnce([]);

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
          projectService: () => projectServiceStub,
          technologyService: () => ({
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
        const wrapper = shallowMount(ProjectUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.project = projectSample;
        projectServiceStub.update.mockResolvedValue(projectSample);

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(projectServiceStub.update).toHaveBeenCalledWith(projectSample);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', async () => {
        // GIVEN
        const entity = {};
        projectServiceStub.create.mockResolvedValue(entity);
        const wrapper = shallowMount(ProjectUpdate, { global: mountOptions });
        comp = wrapper.vm;
        comp.project = entity;

        // WHEN
        comp.save();
        await comp.$nextTick();

        // THEN
        expect(projectServiceStub.create).toHaveBeenCalledWith(entity);
        expect(comp.isSaving).toEqual(false);
      });
    });

    describe('Before route enter', () => {
      it('Should retrieve data', async () => {
        // GIVEN
        projectServiceStub.find.mockResolvedValue(projectSample);
        projectServiceStub.retrieve.mockResolvedValue([projectSample]);

        // WHEN
        route = {
          params: {
            projectId: `${projectSample.id}`,
          },
        };
        const wrapper = shallowMount(ProjectUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(comp.project).toMatchObject(projectSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        projectServiceStub.find.mockResolvedValue(projectSample);
        const wrapper = shallowMount(ProjectUpdate, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
