import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import Project from './project.vue';

type ProjectComponentType = InstanceType<typeof Project>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('Project Management Component', () => {
    let projectServiceStub: any;
    let mountOptions: MountingOptions<ProjectComponentType>['global'];

    beforeEach(() => {
      projectServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      projectServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          projectService: () => projectServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        projectServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(Project, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(projectServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.projects[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: ProjectComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(Project, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        projectServiceStub.retrieve.mockReset();
        projectServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        projectServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeProject();
        await comp.$nextTick(); // clear components

        // THEN
        expect(projectServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(projectServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
