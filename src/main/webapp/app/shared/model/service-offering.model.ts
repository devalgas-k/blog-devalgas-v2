import { type ServiceType } from '@/shared/model/enumerations/service-type.model';
export interface IServiceOffering {
  id?: number;
  title?: string;
  slug?: string;
  type?: keyof typeof ServiceType;
  description?: string;
  priceFrom?: number | null;
  currency?: string | null;
  priceLabel?: string | null;
  displayOrder?: number | null;
  active?: boolean;
}

export class ServiceOffering implements IServiceOffering {
  constructor(
    public id?: number,
    public title?: string,
    public slug?: string,
    public type?: keyof typeof ServiceType,
    public description?: string,
    public priceFrom?: number | null,
    public currency?: string | null,
    public priceLabel?: string | null,
    public displayOrder?: number | null,
    public active?: boolean,
  ) {
    this.active = this.active ?? false;
  }
}
