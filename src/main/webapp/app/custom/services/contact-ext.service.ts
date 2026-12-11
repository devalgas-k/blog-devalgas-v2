import axios from 'axios';

import { type IContactRequest } from '@/custom/model/public.model';

export default class ContactExtService {
  async send(request: IContactRequest): Promise<void> {
    await axios.post('api/public/contact', request);
  }
}
