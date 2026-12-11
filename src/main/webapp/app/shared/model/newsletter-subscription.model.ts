import { type NewsletterStatus } from '@/shared/model/enumerations/newsletter-status.model';
export interface INewsletterSubscription {
  id?: number;
  email?: string;
  consent?: boolean;
  consentAt?: Date;
  status?: keyof typeof NewsletterStatus;
  confirmationToken?: string;
  unsubscribeToken?: string;
  createdAt?: Date;
  confirmedAt?: Date | null;
  unsubscribedAt?: Date | null;
}

export class NewsletterSubscription implements INewsletterSubscription {
  constructor(
    public id?: number,
    public email?: string,
    public consent?: boolean,
    public consentAt?: Date,
    public status?: keyof typeof NewsletterStatus,
    public confirmationToken?: string,
    public unsubscribeToken?: string,
    public createdAt?: Date,
    public confirmedAt?: Date | null,
    public unsubscribedAt?: Date | null,
  ) {
    this.consent = this.consent ?? false;
  }
}
