import { beforeEach, describe, expect, it, vi } from 'vitest';

import axios from 'axios';
import dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from '@/shared/composables/date-format';
import { Article } from '@/shared/model/article.model';

import ArticleService from './article.service';

const error = {
  response: {
    status: null,
    data: {
      type: null,
    },
  },
};

const axiosStub = {
  get: vi.spyOn(axios, 'get'),
  post: vi.spyOn(axios, 'post'),
  put: vi.spyOn(axios, 'put'),
  patch: vi.spyOn(axios, 'patch'),
  delete: vi.spyOn(axios, 'delete'),
};

describe('Service Tests', () => {
  describe('Article Service', () => {
    let service: ArticleService;
    let elemDefault;
    let currentDate: Date;

    beforeEach(() => {
      service = new ArticleService();
      currentDate = new Date();
      elemDefault = new Article(
        123,
        'AAAAAAA',
        'AAAAAAA',
        'AAAAAAA',
        'AAAAAAA',
        'AAAAAAA',
        0,
        'AAAAAAA',
        'DRAFT',
        currentDate,
        currentDate,
        0,
        'AAAAAAA',
        'AAAAAAA',
      );
    });

    describe('Service methods', () => {
      it('should find an element', async () => {
        const returnedFromService = {
          publishedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          updatedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        axiosStub.get.mockResolvedValue({ data: returnedFromService });

        return service.find(123).then(res => {
          expect(res).toMatchObject(elemDefault);
        });
      });

      it('should not find an element', async () => {
        axiosStub.get.mockRejectedValue(error);
        return service
          .find(123)
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should create a Article', async () => {
        const returnedFromService = {
          id: 123,
          publishedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          updatedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        const expected = { publishedAt: currentDate, updatedAt: currentDate, ...returnedFromService };

        axiosStub.post.mockResolvedValue({ data: returnedFromService });
        return service.create({}).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not create a Article', async () => {
        axiosStub.post.mockRejectedValue(error);

        return service
          .create({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should update a Article', async () => {
        const returnedFromService = {
          title: 'BBBBBB',
          slug: 'BBBBBB',
          excerpt: 'BBBBBB',
          contentMd: 'BBBBBB',
          contentHtml: 'BBBBBB',
          renderVersion: 1,
          coverPath: 'BBBBBB',
          status: 'BBBBBB',
          publishedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          updatedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          readingTime: 1,
          seoTitle: 'BBBBBB',
          seoDescription: 'BBBBBB',
          ...elemDefault,
        };

        const expected = { publishedAt: currentDate, updatedAt: currentDate, ...returnedFromService };
        axiosStub.put.mockResolvedValue({ data: returnedFromService });

        return service.update(expected).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not update a Article', async () => {
        axiosStub.put.mockRejectedValue(error);

        return service
          .update({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should partial update a Article', async () => {
        const patchObject = {
          title: 'BBBBBB',
          excerpt: 'BBBBBB',
          contentMd: 'BBBBBB',
          contentHtml: 'BBBBBB',
          coverPath: 'BBBBBB',
          status: 'BBBBBB',
          seoTitle: 'BBBBBB',
          seoDescription: 'BBBBBB',
          ...new Article(),
        };
        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = { publishedAt: currentDate, updatedAt: currentDate, ...returnedFromService };
        axiosStub.patch.mockResolvedValue({ data: returnedFromService });

        return service.partialUpdate(patchObject).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not partial update a Article', async () => {
        axiosStub.patch.mockRejectedValue(error);

        return service
          .partialUpdate({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should return a list of Article', async () => {
        const returnedFromService = {
          title: 'BBBBBB',
          slug: 'BBBBBB',
          excerpt: 'BBBBBB',
          contentMd: 'BBBBBB',
          contentHtml: 'BBBBBB',
          renderVersion: 1,
          coverPath: 'BBBBBB',
          status: 'BBBBBB',
          publishedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          updatedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          readingTime: 1,
          seoTitle: 'BBBBBB',
          seoDescription: 'BBBBBB',
          ...elemDefault,
        };
        const expected = { publishedAt: currentDate, updatedAt: currentDate, ...returnedFromService };
        axiosStub.get.mockResolvedValue([returnedFromService]);
        return service.retrieve().then(res => {
          expect(res).toContainEqual(expected);
        });
      });

      it('should not return a list of Article', async () => {
        axiosStub.get.mockRejectedValue(error);

        return service
          .retrieve()
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should delete a Article', async () => {
        axiosStub.delete.mockResolvedValue({ ok: true });
        return service.delete(123).then(res => {
          expect(res.ok).toBeTruthy();
        });
      });

      it('should not delete a Article', async () => {
        axiosStub.delete.mockRejectedValue(error);

        return service
          .delete(123)
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });
    });
  });
});
