import { flushPromises } from '@vue/test-utils';
import { AxiosError, type AxiosResponse } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { type IPublicProject, type IPublicServiceOffering } from '@/custom/model/public.model';
import ContactExtService from '@/custom/services/contact-ext.service';
import { createTestRouter, mountExt } from '@/custom/testing/mount-ext';

import ContactFormExt from './contact-form-ext.vue';
import ExpertiseIndex from './expertise-index.vue';
import { subjectFor } from './offer-specimen-card.component';
import OfferSpecimenCard from './offer-specimen-card.vue';
import ProjectIndex from './project-index.vue';
import ServiceSwitcher from './service-switcher.vue';
import TechSpecimenGrid from './tech-specimen-grid.vue';

const send = vi.spyOn(ContactExtService.prototype, 'send');

const offering = (patch: Partial<IPublicServiceOffering> = {}): IPublicServiceOffering => ({
  id: 1,
  title: 'Site vitrine',
  slug: 'site-vitrine',
  type: 'FORFAIT',
  description: 'Un site pour présenter votre activité.',
  priceFrom: 1500,
  currency: 'EUR',
  priceLabel: null,
  ...patch,
});

const project = (patch: Partial<IPublicProject> = {}): IPublicProject => ({
  id: 1,
  title: 'Portail RH',
  slug: 'portail-rh',
  summary: 'Refonte du portail.',
  contentHtml: '<p>Contexte</p>',
  coverPath: null,
  demoUrl: 'https://demo.example.org',
  sourceCodeUrl: null,
  status: 'COMPLETED',
  featured: true,
  startDate: '2023-01-01',
  endDate: '2024-06-01',
  technologies: [{ id: 3, name: 'Vue.js', category: 'FRONTEND' }],
  ...patch,
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('TechSpecimenGrid', () => {
  it('cuts the stack in layers, from the interface to quality, and skips empty layers', async () => {
    const wrapper = await mountExt(TechSpecimenGrid, {
      props: {
        technologies: [
          { id: 1, name: 'PostgreSQL', category: 'DATABASE' },
          { id: 2, name: 'Java', category: 'BACKEND', websiteUrl: 'https://dev.java' },
          { id: 3, name: 'Angular', category: 'FRONTEND' },
          { id: 4, name: 'Azure', category: 'CLOUD' },
          { id: 5, name: 'Docker', category: 'DEVOPS' },
        ],
      },
    });
    expect(wrapper.findAll('h3').map(h => h.text())).toEqual(['Interface', 'Serveur', 'Données', 'Production']);
    // DEVOPS comes before CLOUD inside the production layer
    expect(wrapper.findAll('#skills-delivery ~ ul li').map(li => li.text())).toEqual(['Docker', 'Azure']);
    expect(wrapper.get('a').attributes('rel')).toBe('noopener noreferrer');
  });

  it('sets the first three technologies of a layer large', async () => {
    const names = ['Java', 'Spring Boot', 'Spring Security', 'Kafka'];
    const wrapper = await mountExt(TechSpecimenGrid, {
      props: { technologies: names.map((name, i) => ({ id: i + 1, name, category: 'BACKEND' as const })) },
    });
    expect(wrapper.findAll('li').map(li => li.classes('is-primary'))).toEqual([true, true, true, false]);
  });
});

describe('offers and services', () => {
  it('maps an offer to a contact subject', () => {
    expect(subjectFor({ slug: 'x', type: 'REGIE' })).toBe('REGIE');
    expect(subjectFor({ slug: 'site-vitrine', type: 'FORFAIT' })).toBe('SITE_VITRINE');
    expect(subjectFor({ slug: 'application-web', type: 'FORFAIT' })).toBe('APPLICATION_WEB');
    expect(subjectFor({ slug: 'audit', type: 'FORFAIT' })).toBe('SERVICE');
  });

  it('shows a starting price or the quote label and links to the prefilled form', async () => {
    const priced = await mountExt(OfferSpecimenCard, { props: { offering: offering() } });
    expect(priced.text().replace(/\s/g, ' ')).toContain('À partir de');
    expect(priced.text()).toContain('1');
    expect(priced.get('a').attributes('href')).toBe('/?subject=SITE_VITRINE#contact');
    const quote = await mountExt(OfferSpecimenCard, { props: { offering: offering({ priceFrom: null, slug: 'app' }) } });
    expect(quote.text()).toContain('Sur devis');
  });

  it('switches between régie and forfait and lists only fixed-price offers', async () => {
    const wrapper = await mountExt(ServiceSwitcher, {
      props: { offerings: [offering(), offering({ id: 2, type: 'REGIE', title: 'Régie' })], modelValue: 'regie' },
    });
    expect(wrapper.get('#services-panel-regie').attributes('hidden')).toBeUndefined();
    expect(wrapper.get('#services-panel-forfait').attributes('hidden')).toBeDefined();
    await wrapper.findAll('[role="tab"]')[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['forfait']);
    await wrapper.setProps({ modelValue: 'forfait' });
    expect(wrapper.findAll('.dv-offer')).toHaveLength(1);
  });

  it('numbers the fields of work', async () => {
    const wrapper = await mountExt(ExpertiseIndex, {
      props: {
        expertises: [
          { title: 'A', description: 'a' },
          { title: 'B', description: 'b' },
        ],
      },
    });
    expect(wrapper.findAll('.dv-expertise__number').map(n => n.text())).toEqual(['01', '02']);
  });
});

describe('ProjectIndex', () => {
  it('opens one project at a time, from a click or from the hash', async () => {
    const router = createTestRouter();
    await router.push('/#projet-site');
    const wrapper = await mountExt(ProjectIndex, {
      router,
      props: { projects: [project(), project({ id: 2, slug: 'site', title: 'Site' })] },
    });
    const items = wrapper.findAll('.dv-accordion');
    expect(items[1].classes()).toContain('is-open');
    await items[0].get('button').trigger('click');
    expect(items[0].classes()).toContain('is-open');
    expect(items[1].classes()).not.toContain('is-open');
    expect(wrapper.text()).toContain('2023–2024');
    expect(wrapper.text()).toContain('Terminé');
    expect(wrapper.find('.dv-case__placeholder').exists()).toBe(true);
  });
});

describe('ContactFormExt', () => {
  const fill = async (wrapper: Awaited<ReturnType<typeof mountExt>>) => {
    await wrapper.get('#contact-name').setValue('Ada Lovelace');
    await wrapper.get('#contact-email').setValue('ada@example.org');
    await wrapper.get('#contact-subject').setValue('REGIE');
    await wrapper.get('#contact-message').setValue('Bonjour, je cherche un développeur pour une mission.');
    await wrapper.get('#contact-consent').setValue(true);
  };

  beforeEach(() => {
    send.mockClear();
    send.mockResolvedValue();
  });

  it('prefills the subject', async () => {
    const wrapper = await mountExt(ContactFormExt, { props: { initialSubject: 'SITE_VITRINE' } });
    expect((wrapper.get('#contact-subject').element as HTMLSelectElement).value).toBe('SITE_VITRINE');
  });

  it('does not send an invalid form and focuses the first error', async () => {
    const wrapper = await mountExt(ContactFormExt);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(send).not.toHaveBeenCalled();
    expect(wrapper.text()).toContain('Le formulaire contient des erreurs.');
    expect(document.activeElement?.id).toBe('contact-name');
  });

  it('rejects a short message and a wrong e-mail', async () => {
    const wrapper = await mountExt(ContactFormExt);
    await fill(wrapper);
    await wrapper.get('#contact-email').setValue('ada@');
    await wrapper.get('#contact-message').setValue('trop court');
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(wrapper.text()).toContain('Saisissez une adresse e-mail valide.');
    expect(wrapper.text()).toContain('20 caractères au minimum.');
  });

  it('sends a valid form, with the honeypot, and thanks the visitor', async () => {
    send.mockResolvedValue();
    const wrapper = await mountExt(ContactFormExt);
    await fill(wrapper);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ name: 'Ada Lovelace', subject: 'REGIE', consent: true, website: '' }));
    expect(wrapper.text()).toContain('Merci Ada Lovelace');
  });

  it('explains a rate limit and keeps the input', async () => {
    send.mockRejectedValue(new AxiosError('429', '429', undefined, undefined, { status: 429 } as AxiosResponse));
    const wrapper = await mountExt(ContactFormExt);
    await fill(wrapper);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(wrapper.text()).toContain('Trop de messages envoyés');
    expect((wrapper.get('#contact-name').element as HTMLInputElement).value).toBe('Ada Lovelace');
  });
});
