import { beforeEach, describe, expect, it, vi } from 'vitest';

import axios from 'axios';

import { ServiceOffering } from '@/shared/model/service-offering.model';

import ServiceOfferingService from './service-offering.service';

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
  describe('ServiceOffering Service', () => {
    let service: ServiceOfferingService;
    let elemDefault;

    beforeEach(() => {
      service = new ServiceOfferingService();
      elemDefault = new ServiceOffering(123, 'AAAAAAA', 'AAAAAAA', 'REGIE', 'AAAAAAA', 0, 'AAAAAAA', 'AAAAAAA', 0, false);
    });

    describe('Service methods', () => {
      it('should find an element', async () => {
        const returnedFromService = { ...elemDefault };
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

      it('should create a ServiceOffering', async () => {
        const returnedFromService = { id: 123, ...elemDefault };
        const expected = { ...returnedFromService };

        axiosStub.post.mockResolvedValue({ data: returnedFromService });
        return service.create({}).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not create a ServiceOffering', async () => {
        axiosStub.post.mockRejectedValue(error);

        return service
          .create({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should update a ServiceOffering', async () => {
        const returnedFromService = {
          title: 'BBBBBB',
          slug: 'BBBBBB',
          type: 'BBBBBB',
          description: 'BBBBBB',
          priceFrom: 1,
          currency: 'BBBBBB',
          priceLabel: 'BBBBBB',
          displayOrder: 1,
          active: true,
          ...elemDefault,
        };

        const expected = { ...returnedFromService };
        axiosStub.put.mockResolvedValue({ data: returnedFromService });

        return service.update(expected).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not update a ServiceOffering', async () => {
        axiosStub.put.mockRejectedValue(error);

        return service
          .update({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should partial update a ServiceOffering', async () => {
        const patchObject = {
          title: 'BBBBBB',
          description: 'BBBBBB',
          priceFrom: 1,
          priceLabel: 'BBBBBB',
          active: true,
          ...new ServiceOffering(),
        };
        const returnedFromService = Object.assign(patchObject, elemDefault);

        const expected = { ...returnedFromService };
        axiosStub.patch.mockResolvedValue({ data: returnedFromService });

        return service.partialUpdate(patchObject).then(res => {
          expect(res).toMatchObject(expected);
        });
      });

      it('should not partial update a ServiceOffering', async () => {
        axiosStub.patch.mockRejectedValue(error);

        return service
          .partialUpdate({})
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should return a list of ServiceOffering', async () => {
        const returnedFromService = {
          title: 'BBBBBB',
          slug: 'BBBBBB',
          type: 'BBBBBB',
          description: 'BBBBBB',
          priceFrom: 1,
          currency: 'BBBBBB',
          priceLabel: 'BBBBBB',
          displayOrder: 1,
          active: true,
          ...elemDefault,
        };
        const expected = { ...returnedFromService };
        axiosStub.get.mockResolvedValue([returnedFromService]);
        return service.retrieve().then(res => {
          expect(res).toContainEqual(expected);
        });
      });

      it('should not return a list of ServiceOffering', async () => {
        axiosStub.get.mockRejectedValue(error);

        return service
          .retrieve()
          .then()
          .catch(err => {
            expect(err).toMatchObject(error);
          });
      });

      it('should delete a ServiceOffering', async () => {
        axiosStub.delete.mockResolvedValue({ ok: true });
        return service.delete(123).then(res => {
          expect(res.ok).toBeTruthy();
        });
      });

      it('should not delete a ServiceOffering', async () => {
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
