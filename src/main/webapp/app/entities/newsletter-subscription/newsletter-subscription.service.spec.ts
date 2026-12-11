import { beforeEach, describe, expect, it, vi } from 'vitest';

import axios from 'axios';
import dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from '@/shared/composables/date-format';
import { NewsletterSubscription } from '@/shared/model/newsletter-subscription.model';

import NewsletterSubscriptionService from './newsletter-subscription.service';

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
  describe('NewsletterSubscription Service', () => {
    let service: NewsletterSubscriptionService;
    let elemDefault;
    let currentDate: Date;

    beforeEach(() => {
      service = new NewsletterSubscriptionService();
      currentDate = new Date();
      elemDefault = new NewsletterSubscription(
        123,
        'AAAAAAA',
        false,
        currentDate,
        'PENDING',
        'AAAAAAA',
        'AAAAAAA',
        currentDate,
        currentDate,
        currentDate,
      );
    });

    describe('Service methods', () => {
      it('should find an element', async () => {
        const returnedFromService = {
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          createdAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          confirmedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          unsubscribedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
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

      it('should create a NewsletterSubscription', async () => {
        const returnedFromService = {
          id: 123,
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          createdAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          confirmedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          unsubscribedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        const expected = {
          consentAt: currentDate,
          createdAt: currentDate,
          confirmedAt: currentDate,
          unsubscribedAt: currentDate,
          ...returnedFromService,
        };

        axiosStub.post.mockResolvedValue({ data: returnedFromService });
        return service.create({}).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not create a NewsletterSubscription', async () => {
        axiosStub.post.mockRejectedValue(error);

        return service
          .create({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should update a NewsletterSubscription', async () => {
        const returnedFromService = {
          email: 'BBBBBB',
          consent: true,
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          status: 'BBBBBB',
          confirmationToken: 'BBBBBB',
          unsubscribeToken: 'BBBBBB',
          createdAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          confirmedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          unsubscribedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };

        const expected = {
          consentAt: currentDate,
          createdAt: currentDate,
          confirmedAt: currentDate,
          unsubscribedAt: currentDate,
          ...returnedFromService,
        };
        axiosStub.put.mockResolvedValue({ data: returnedFromService });

        return service.update(expected).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not update a NewsletterSubscription', async () => {
        axiosStub.put.mockRejectedValue(error);

        return service
          .update({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should partial update a NewsletterSubscription', async () => {
        const patchObject = {
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          confirmationToken: 'BBBBBB',
          unsubscribeToken: 'BBBBBB',
          ...new NewsletterSubscription(),
        };
        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = {
          consentAt: currentDate,
          createdAt: currentDate,
          confirmedAt: currentDate,
          unsubscribedAt: currentDate,
          ...returnedFromService,
        };
        axiosStub.patch.mockResolvedValue({ data: returnedFromService });

        return service.partialUpdate(patchObject).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not partial update a NewsletterSubscription', async () => {
        axiosStub.patch.mockRejectedValue(error);

        return service
          .partialUpdate({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should return a list of NewsletterSubscription', async () => {
        const returnedFromService = {
          email: 'BBBBBB',
          consent: true,
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          status: 'BBBBBB',
          confirmationToken: 'BBBBBB',
          unsubscribeToken: 'BBBBBB',
          createdAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          confirmedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          unsubscribedAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        const expected = {
          consentAt: currentDate,
          createdAt: currentDate,
          confirmedAt: currentDate,
          unsubscribedAt: currentDate,
          ...returnedFromService,
        };
        axiosStub.get.mockResolvedValue([returnedFromService]);
        return service.retrieve().then(res => {
          expect(res).toContainEqual(expected);
        });
      });

      it('should not return a list of NewsletterSubscription', async () => {
        axiosStub.get.mockRejectedValue(error);

        return service
          .retrieve()
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should delete a NewsletterSubscription', async () => {
        axiosStub.delete.mockResolvedValue({ ok: true });
        return service.delete(123).then(res => {
          expect(res.ok).toBeTruthy();
        });
      });

      it('should not delete a NewsletterSubscription', async () => {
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
