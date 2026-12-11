import axios from 'axios';

import { type ICookieConsentRequest } from '@/custom/model/public.model';

/** Sends the proof of a cookie choice. Failures are ignored: the choice stored in the browser is what applies. */
export default class CookieConsentExtService {
  async record(request: ICookieConsentRequest): Promise<void> {
    try {
      await axios.post('api/public/cookie-consents', request);
    } catch {
      // ignored on purpose
    }
  }
}
