import axios from 'axios';

const baseApiUrl = 'api/public/newsletter';

export default class NewsletterExtService {
  async subscribe(email: string, consent: boolean): Promise<void> {
    await axios.post(`${baseApiUrl}/subscribe`, { email, consent });
  }

  async confirm(token: string): Promise<void> {
    await axios.post(`${baseApiUrl}/confirm`, { token });
  }

  async unsubscribe(token: string): Promise<void> {
    await axios.post(`${baseApiUrl}/unsubscribe`, { token });
  }
}
