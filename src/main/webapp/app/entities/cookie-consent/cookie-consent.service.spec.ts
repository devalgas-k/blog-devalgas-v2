import { beforeEach, describe, expect, it, vi } from 'vitest';

import axios from 'axios';
import dayjs from 'dayjs';

import { DATE_TIME_FORMAT } from '@/shared/composables/date-format';
import { CookieConsent } from '@/shared/model/cookie-consent.model';

import CookieConsentService from './cookie-consent.service';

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
  describe('CookieConsent Service', () => {
    let service: CookieConsentService;
    let elemDefault;
    let currentDate: Date;

    beforeEach(() => {
      service = new CookieConsentService();
      currentDate = new Date();
      elemDefault = new CookieConsent(123, 'AAAAAAA', 'AAAAAAA', false, 'ACCEPT_ALL', currentDate, currentDate);
    });

    describe('Service methods', () => {
      it('should find an element', async () => {
        const returnedFromService = {
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          withdrawnAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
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

      it('should create a CookieConsent', async () => {
        const returnedFromService = {
          id: 123,
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          withdrawnAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        const expected = { consentAt: currentDate, withdrawnAt: currentDate, ...returnedFromService };

        axiosStub.post.mockResolvedValue({ data: returnedFromService });
        return service.create({}).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not create a CookieConsent', async () => {
        axiosStub.post.mockRejectedValue(error);

        return service
          .create({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should update a CookieConsent', async () => {
        const returnedFromService = {
          visitorKey: 'BBBBBB',
          policyVersion: 'BBBBBB',
          analytics: true,
          action: 'BBBBBB',
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          withdrawnAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };

        const expected = { consentAt: currentDate, withdrawnAt: currentDate, ...returnedFromService };
        axiosStub.put.mockResolvedValue({ data: returnedFromService });

        return service.update(expected).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not update a CookieConsent', async () => {
        axiosStub.put.mockRejectedValue(error);

        return service
          .update({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should partial update a CookieConsent', async () => {
        const patchObject = { visitorKey: 'BBBBBB', policyVersion: 'BBBBBB', analytics: true, ...new CookieConsent() };
        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = { consentAt: currentDate, withdrawnAt: currentDate, ...returnedFromService };
        axiosStub.patch.mockResolvedValue({ data: returnedFromService });

        return service.partialUpdate(patchObject).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not partial update a CookieConsent', async () => {
        axiosStub.patch.mockRejectedValue(error);

        return service
          .partialUpdate({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should return a list of CookieConsent', async () => {
        const returnedFromService = {
          visitorKey: 'BBBBBB',
          policyVersion: 'BBBBBB',
          analytics: true,
          action: 'BBBBBB',
          consentAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          withdrawnAt: dayjs(currentDate).format(DATE_TIME_FORMAT),
          ...elemDefault,
        };
        const expected = { consentAt: currentDate, withdrawnAt: currentDate, ...returnedFromService };
        axiosStub.get.mockResolvedValue([returnedFromService]);
        return service.retrieve().then(res => {
          expect(res).toContainEqual(expected);
        });
      });

      it('should not return a list of CookieConsent', async () => {
        axiosStub.get.mockRejectedValue(error);

        return service
          .retrieve()
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should delete a CookieConsent', async () => {
        axiosStub.delete.mockResolvedValue({ ok: true });
        return service.delete(123).then(res => {
          expect(res.ok).toBeTruthy();
        });
      });

      it('should not delete a CookieConsent', async () => {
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
