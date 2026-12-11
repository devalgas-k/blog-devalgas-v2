import { type CookieConsentAction } from '@/shared/model/enumerations/cookie-consent-action.model';
export interface ICookieConsent {
  id?: number;
  visitorKey?: string;
  policyVersion?: string;
  analytics?: boolean;
  action?: keyof typeof CookieConsentAction;
  consentAt?: Date;
  withdrawnAt?: Date | null;
}

export class CookieConsent implements ICookieConsent {
  constructor(
    public id?: number,
    public visitorKey?: string,
    public policyVersion?: string,
    public analytics?: boolean,
    public action?: keyof typeof CookieConsentAction,
    public consentAt?: Date,
    public withdrawnAt?: Date | null,
  ) {
    this.analytics = this.analytics ?? false;
  }
}
