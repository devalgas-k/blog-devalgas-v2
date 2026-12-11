import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import ContactMessage from './contact-message.vue';

type ContactMessageComponentType = InstanceType<typeof ContactMessage>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('ContactMessage Management Component', () => {
    let contactMessageServiceStub: any;
    let mountOptions: MountingOptions<ContactMessageComponentType>['global'];

    beforeEach(() => {
      contactMessageServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      contactMessageServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          contactMessageService: () => contactMessageServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        contactMessageServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(ContactMessage, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(contactMessageServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.contactMessages[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: ContactMessageComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(ContactMessage, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        contactMessageServiceStub.retrieve.mockReset();
        contactMessageServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        contactMessageServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeContactMessage();
        await comp.$nextTick(); // clear components

        // THEN
        expect(contactMessageServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(contactMessageServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
