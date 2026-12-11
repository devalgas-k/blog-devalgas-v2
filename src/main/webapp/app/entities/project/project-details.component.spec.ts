import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type RouteLocation } from 'vue-router';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ProjectDetails from './project-details.vue';

type ProjectDetailsComponentType = InstanceType<typeof ProjectDetails>;

let route: Partial<RouteLocation>;
const routerGoMock = vi.fn();

vi.mock('vue-router', () => ({
  useRoute: () => route,
  useRouter: () => ({ go: routerGoMock }),
}));

const projectSample = { id: 123 };

describe('Component Tests', () => {
  let alertService: AlertService;

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe('Project Management Detail Component', () => {
    let projectServiceStub: any;
    let mountOptions: MountingOptions<ProjectDetailsComponentType>['global'];

    beforeEach(() => {
      route = {};
      projectServiceStub = {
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
          projectService: () => projectServiceStub,
        },
      };
    });

    describe('Navigate to details', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        projectServiceStub.find.mockResolvedValue(projectSample);
        route = {
          params: {
            projectId: `${123}`,
          },
        };
        const wrapper = shallowMount(ProjectDetails, { global: mountOptions });
        const comp = wrapper.vm;
        // WHEN
        await comp.$nextTick();

        // THEN
        expect(comp.project).toMatchObject(projectSample);
      });
    });

    describe('Previous state', () => {
      it('Should go previous state', async () => {
        projectServiceStub.find.mockResolvedValue(projectSample);
        const wrapper = shallowMount(ProjectDetails, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        comp.previousState();
        await comp.$nextTick();

        expect(routerGoMock).toHaveBeenCalledWith(-1);
      });
    });
  });
});
