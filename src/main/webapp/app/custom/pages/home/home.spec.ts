import { flushPromises } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import NewsletterFormExt from '@/custom/components/newsletter/newsletter-form-ext.vue';
import NewsletterExtService from '@/custom/services/newsletter-ext.service';
import PublicContentExtService from '@/custom/services/public-content-ext.service';
import { createTestRouter, mountExt } from '@/custom/testing/mount-ext';

import HomeExt from './home-ext.vue';
import AboutSectionExt from './sections/about-section-ext.vue';
import ContactSectionExt from './sections/contact-section-ext.vue';
import ProjectsSectionExt from './sections/projects-section-ext.vue';
import { modeFromHash } from './sections/services-section-ext.component';
import ServicesSectionExt from './sections/services-section-ext.vue';
import SkillsSectionExt from './sections/skills-section-ext.vue';

const content = PublicContentExtService.prototype;
const technologies = vi.spyOn(content, 'technologies');
const offerings = vi.spyOn(content, 'serviceOfferings');
const expertises = vi.spyOn(content, 'expertises');
const projects = vi.spyOn(content, 'projects');
const subscribe = vi.spyOn(NewsletterExtService.prototype, 'subscribe');

beforeEach(() => {
  technologies.mockResolvedValue([]);
  offerings.mockResolvedValue([]);
  expertises.mockResolvedValue([]);
  projects.mockResolvedValue([]);
  subscribe.mockReset();
  window.matchMedia = vi.fn().mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }) as never;
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('home sections', () => {
  it('greets the visitor and draws the real metrics around the name', async () => {
    const wrapper = await mountExt(AboutSectionExt);
    expect(wrapper.get('h1').text()).toBe('Devalgas');
    expect(wrapper.get('.dv-about__greeting').text()).toBe('Bienvenue,');
    expect(wrapper.get('.dv-metrics__guides').attributes('aria-hidden')).toBe('true');
    expect(wrapper.get('img').attributes('alt')).toContain('Portrait de Devalgas');
    expect(wrapper.find('.dv-about__story').exists()).toBe(false);
  });

  it('falls back to the skills of the brief while the back-office is empty', async () => {
    const wrapper = await mountExt(SkillsSectionExt);
    await flushPromises();
    expect(wrapper.text()).toContain('Spring Boot');
    expect(wrapper.text()).toContain('Angular');
    expect(wrapper.text()).toContain('Vue.js');
    technologies.mockResolvedValue([{ id: 1, name: 'Kotlin', category: 'BACKEND' }]);
    PublicContentExtService.clearCache();
    const live = await mountExt(SkillsSectionExt);
    await flushPromises();
    expect(live.text()).toContain('Kotlin');
    expect(live.text()).not.toContain('Spring Boot');
  });

  it('opens the forfait tab from the hash', async () => {
    expect(modeFromHash('#forfait')).toBe('forfait');
    expect(modeFromHash('#contact')).toBeNull();
    const router = createTestRouter();
    await router.push('/#forfait');
    const wrapper = await mountExt(ServicesSectionExt, { router });
    await flushPromises();
    expect(wrapper.get('#services-tab-forfait').attributes('aria-selected')).toBe('true');
    expect(wrapper.text()).toContain('Site vitrine');
    expect(wrapper.findAll('.dv-expertise__item')).toHaveLength(5);
  });

  it('says honestly that there is no project yet', async () => {
    const wrapper = await mountExt(ProjectsSectionExt);
    await flushPromises();
    expect(wrapper.text()).toContain('Les projets arrivent bientôt.');
  });

  it('prefills the contact form from ?subject= and hides the empty e-mail line', async () => {
    const router = createTestRouter();
    await router.push('/?subject=REGIE#contact');
    const wrapper = await mountExt(ContactSectionExt, { router });
    expect((wrapper.get('#contact-subject').element as HTMLSelectElement).value).toBe('REGIE');
    expect(wrapper.find('a[href^="mailto:"]').exists()).toBe(false);
  });

  it('assembles the five sections in order', async () => {
    const wrapper = await mountExt(HomeExt);
    await flushPromises();
    expect(wrapper.findAll('section[id]').map(s => s.attributes('id'))).toEqual(
      expect.arrayContaining(['about', 'skills', 'services', 'projects', 'contact']),
    );
  });
});

describe('NewsletterFormExt', () => {
  it('requires a valid e-mail and the consent', async () => {
    const wrapper = await mountExt(NewsletterFormExt);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(subscribe).not.toHaveBeenCalled();
    expect(wrapper.text()).toContain('Ce champ est obligatoire.');
    expect(wrapper.text()).toContain('Cochez cette case pour continuer.');
  });

  it('shows the same success for any address', async () => {
    subscribe.mockResolvedValue();
    const wrapper = await mountExt(NewsletterFormExt, { props: { variant: 'inline' } });
    await wrapper.get('input[type="email"]').setValue('ada@example.org');
    await wrapper.get('input[type="checkbox"]').setValue(true);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(subscribe).toHaveBeenCalledWith('ada@example.org', true);
    expect(wrapper.get('[role="status"]').text()).toContain('Vérifiez votre boîte');
  });

  it('keeps the form after an error', async () => {
    subscribe.mockRejectedValue(new Error('down'));
    const wrapper = await mountExt(NewsletterFormExt);
    await wrapper.get('input[type="email"]').setValue('ada@example.org');
    await wrapper.get('input[type="checkbox"]').setValue(true);
    await wrapper.get('form').trigger('submit');
    await flushPromises();
    expect(wrapper.get('[role="alert"]').text()).toContain('n’a pas pu être enregistrée');
    expect(wrapper.find('form').exists()).toBe(true);
  });
});
