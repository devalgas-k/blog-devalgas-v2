import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import Skill from './skill.vue';

type SkillComponentType = InstanceType<typeof Skill>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('Skill Management Component', () => {
    let skillServiceStub: any;
    let mountOptions: MountingOptions<SkillComponentType>['global'];

    beforeEach(() => {
      skillServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      skillServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          skillService: () => skillServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        skillServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(Skill, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(skillServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.skills[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: SkillComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(Skill, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        skillServiceStub.retrieve.mockReset();
        skillServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        skillServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeSkill();
        await comp.$nextTick(); // clear components

        // THEN
        expect(skillServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(skillServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
