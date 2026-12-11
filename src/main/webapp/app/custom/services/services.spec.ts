import axios from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ContactExtService from './contact-ext.service';
import CookieConsentExtService from './cookie-consent-ext.service';
import NewsletterExtService from './newsletter-ext.service';
import PublicContentExtService from './public-content-ext.service';

const get = vi.spyOn(axios, 'get');
const post = vi.spyOn(axios, 'post');

describe('public services', () => {
  beforeEach(() => {
    get.mockReset();
    post.mockReset();
    PublicContentExtService.clearCache();
  });

  it('caches the home page lists', async () => {
    get.mockResolvedValue({ data: [{ id: 1 }] });
    const service = new PublicContentExtService();
    await service.technologies();
    await new PublicContentExtService().technologies();
    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith('api/public/technologies');
  });

  it('forgets a failed list so the next call retries', async () => {
    get.mockRejectedValueOnce(new Error('down')).mockResolvedValue({ data: [] });
    const service = new PublicContentExtService();
    await expect(service.projects()).rejects.toThrow('down');
    await new Promise(resolve => setTimeout(resolve));
    await expect(service.projects()).resolves.toEqual([]);
    expect(get).toHaveBeenCalledTimes(2);
  });

  it('sends only the filters that are set', async () => {
    get.mockResolvedValue({ data: { content: [] } });
    await new PublicContentExtService().articles({ page: 2, category: 'java', q: '' });
    expect(get).toHaveBeenCalledWith('api/public/articles', { params: { page: 2, size: 10, category: 'java' } });
  });

  it('encodes the article slug', async () => {
    get.mockResolvedValue({ data: {} });
    await new PublicContentExtService().article('a b');
    expect(get).toHaveBeenCalledWith('api/public/articles/a%20b');
  });

  it('posts the forms', async () => {
    post.mockResolvedValue({});
    await new ContactExtService().send({
      name: 'Ada',
      email: 'a@b.fr',
      subject: 'AUTRE',
      message: 'x'.repeat(20),
      consent: true,
      website: '',
    });
    await new NewsletterExtService().subscribe('a@b.fr', true);
    await new NewsletterExtService().confirm('t1');
    await new NewsletterExtService().unsubscribe('t2');
    expect(post.mock.calls.map(c => c[0])).toEqual([
      'api/public/contact',
      'api/public/newsletter/subscribe',
      'api/public/newsletter/confirm',
      'api/public/newsletter/unsubscribe',
    ]);
    expect(post.mock.calls[2][1]).toEqual({ token: 't1' });
  });

  it('ignores a failed consent record', async () => {
    post.mockRejectedValue(new Error('offline'));
    await expect(
      new CookieConsentExtService().record({ visitorKey: 'k', policyVersion: '2026-12', analytics: false, action: 'REJECT_OPTIONAL' }),
    ).resolves.toBeUndefined();
  });
});
