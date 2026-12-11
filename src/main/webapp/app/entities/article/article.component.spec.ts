import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type MountingOptions, shallowMount } from '@vue/test-utils';

import AlertService from '@/shared/alert/alert.service';

import Article from './article.vue';

type ArticleComponentType = InstanceType<typeof Article>;

const bModalStub = {
  render: () => {},
  methods: {
    hide: () => {},
    show: () => {},
  },
};

describe('Component Tests', () => {
  let alertService: AlertService;

  describe('Article Management Component', () => {
    let articleServiceStub: any;
    let mountOptions: MountingOptions<ArticleComponentType>['global'];

    beforeEach(() => {
      articleServiceStub = {
        retrieve: vi.fn(),
        delete: vi.fn(),
      };
      articleServiceStub.retrieve.mockResolvedValue({ headers: {} });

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
          articleService: () => articleServiceStub,
        },
      };
    });

    describe('Mount', () => {
      it('Should call load all on init', async () => {
        // GIVEN
        articleServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [{ id: 123 }] });

        // WHEN
        const wrapper = shallowMount(Article, { global: mountOptions });
        const comp = wrapper.vm;
        await comp.$nextTick();

        // THEN
        expect(articleServiceStub.retrieve).toHaveBeenCalledOnce();
        expect(comp.articles[0]).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
    describe('Handles', () => {
      let comp: ArticleComponentType;

      beforeEach(async () => {
        const wrapper = shallowMount(Article, { global: mountOptions });
        comp = wrapper.vm;
        await comp.$nextTick();
        articleServiceStub.retrieve.mockReset();
        articleServiceStub.retrieve.mockResolvedValue({ headers: {}, data: [] });
      });

      it('Should call delete service on confirmDelete', async () => {
        // GIVEN
        articleServiceStub.delete.mockResolvedValue({});

        // WHEN
        comp.prepareRemove({ id: 123 });

        comp.removeArticle();
        await comp.$nextTick(); // clear components

        // THEN
        expect(articleServiceStub.delete).toHaveBeenCalled();

        // THEN
        await comp.$nextTick(); // handle component clear watch
        expect(articleServiceStub.retrieve).toHaveBeenCalledTimes(1);
      });
    });
  });
});
