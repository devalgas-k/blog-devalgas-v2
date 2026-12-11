import { nextTick } from 'vue';

import { afterEach, describe, expect, it } from 'vitest';

import { mountExt } from '@/custom/testing/mount-ext';

import DvAccordionItem from './dv-accordion-item.vue';
import DvButton from './dv-button.vue';
import DvCheckbox from './dv-checkbox.vue';
import DvChip from './dv-chip.vue';
import DvField from './dv-field.vue';
import DvSkeleton from './dv-skeleton.vue';
import DvStateMessage from './dv-state-message.vue';
import DvSwitch from './dv-switch.vue';
import DvTabs from './dv-tabs.vue';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('DvButton', () => {
  it('renders a button, a router link or an external link', async () => {
    expect((await mountExt(DvButton, { slots: { default: 'Go' } })).element.tagName).toBe('BUTTON');
    const link = await mountExt(DvButton, { props: { to: { name: 'BlogExt' } }, slots: { default: 'Blog' } });
    expect(link.attributes('href')).toBe('/blog');
    const external = await mountExt(DvButton, { props: { href: 'https://github.com' }, slots: { default: 'Code' } });
    expect(external.attributes('rel')).toBe('noopener noreferrer');
    expect(external.attributes('target')).toBe('_blank');
    expect(external.text()).toContain('nouvel onglet');
  });

  it('blocks clicks while loading', async () => {
    const wrapper = await mountExt(DvButton, { props: { loading: true }, slots: { default: 'Send' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.attributes('disabled')).toBeDefined();
  });
});

describe('DvField', () => {
  it('links the label, the error and the value', async () => {
    const wrapper = await mountExt(DvField, { props: { id: 'f', label: 'Nom', modelValue: '', error: 'Obligatoire', required: true } });
    const input = wrapper.get('input');
    expect(wrapper.get('label').attributes('for')).toBe('f');
    expect(input.attributes('aria-invalid')).toBe('true');
    expect(input.attributes('aria-describedby')).toBe('f-error');
    await input.setValue('Ada');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['Ada']);
  });

  it('counts the characters of a textarea', async () => {
    const wrapper = await mountExt(DvField, {
      props: { id: 'm', label: 'Message', as: 'textarea', modelValue: 'abc', counter: true, maxlength: 10 },
    });
    expect(wrapper.get('.dv-field__counter').text()).toBe('3 / 10');
  });

  it('renders the options of a select', async () => {
    const wrapper = await mountExt(DvField, {
      props: { id: 's', label: 'Objet', as: 'select', placeholder: 'Choisir', options: [{ value: 'A', label: 'Option A' }] },
    });
    expect(wrapper.findAll('option').map(o => o.text())).toEqual(['Choisir', 'Option A']);
  });
});

describe('DvCheckbox and DvSwitch', () => {
  it('emits the checkbox state', async () => {
    const wrapper = await mountExt(DvCheckbox, { props: { id: 'c', label: 'OK' } });
    await wrapper.get('input').setValue(true);
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
  });

  it('toggles a switch unless it is locked', async () => {
    const wrapper = await mountExt(DvSwitch, { props: { id: 's', label: 'Analytics', modelValue: false } });
    const control = wrapper.get('[role="switch"]');
    expect(control.attributes('aria-checked')).toBe('false');
    await control.trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
    const locked = await mountExt(DvSwitch, {
      props: { id: 'n', label: 'Nécessaires', modelValue: true, locked: true, lockedLabel: 'Toujours actifs' },
    });
    await locked.get('[role="switch"]').trigger('click');
    expect(locked.emitted('update:modelValue')).toBeUndefined();
    expect(locked.text()).toContain('Toujours actifs');
  });
});

describe('DvTabs', () => {
  const tabs = [
    { id: 'regie', label: 'En régie' },
    { id: 'forfait', label: 'Au forfait' },
  ];

  it('follows the ARIA tabs pattern with arrow keys, Home and End', async () => {
    const wrapper = await mountExt(DvTabs, { props: { tabs, modelValue: 'regie', label: 'Mode', idPrefix: 's' } });
    const [first, second] = wrapper.findAll('[role="tab"]');
    expect(first.attributes('aria-selected')).toBe('true');
    expect(first.attributes('tabindex')).toBe('0');
    expect(second.attributes('tabindex')).toBe('-1');
    expect(first.attributes('aria-controls')).toBe('s-panel-regie');
    await first.trigger('keydown', { key: 'ArrowRight' });
    await first.trigger('keydown', { key: 'ArrowLeft' });
    await first.trigger('keydown', { key: 'End' });
    expect(wrapper.emitted('update:modelValue')!.map(e => e[0])).toEqual(['forfait', 'forfait', 'forfait']);
  });
});

describe('DvAccordionItem', () => {
  it('exposes its state and keeps a closed panel inert', async () => {
    const wrapper = await mountExt(DvAccordionItem, { props: { id: 'p', open: false }, slots: { header: 'Projet', default: 'Détails' } });
    const button = wrapper.get('button');
    expect(button.attributes('aria-expanded')).toBe('false');
    expect(button.attributes('aria-controls')).toBe('p-panel');
    expect(wrapper.get('[role="region"]').attributes('inert')).toBeDefined();
    await button.trigger('click');
    expect(wrapper.emitted('toggle')).toHaveLength(1);
    await wrapper.setProps({ open: true });
    expect(wrapper.get('[role="region"]').attributes('inert')).toBeUndefined();
  });
});

describe('DvChip, DvSkeleton and DvStateMessage', () => {
  it('marks the active chip', async () => {
    const wrapper = await mountExt(DvChip, { props: { to: { name: 'BlogExt' }, active: true }, slots: { default: 'Java' } });
    expect(wrapper.attributes('aria-current')).toBe('true');
    expect(wrapper.classes()).toContain('dv-chip--active');
  });

  it('hides the skeleton from assistive technologies', async () => {
    const wrapper = await mountExt(DvSkeleton, { props: { lines: 3, ratio: '16:9' } });
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.findAll('.dv-skeleton__line')).toHaveLength(3);
    expect(wrapper.get('.dv-skeleton__block').attributes('style')).toContain('aspect-ratio: 16 / 9');
  });

  it('uses alert for errors, status for success and emits its action', async () => {
    const error = await mountExt(DvStateMessage, { props: { kind: 'error', title: 'Erreur', actionLabel: 'Réessayer' } });
    expect(error.attributes('role')).toBe('alert');
    await error.get('button').trigger('click');
    expect(error.emitted('action')).toHaveLength(1);
    const success = await mountExt(DvStateMessage, { props: { kind: 'success', title: 'OK' } });
    expect(success.attributes('role')).toBe('status');
    (success.vm as unknown as { focus: () => void }).focus();
    await nextTick();
    expect(document.activeElement).toBe(success.element);
  });
});
