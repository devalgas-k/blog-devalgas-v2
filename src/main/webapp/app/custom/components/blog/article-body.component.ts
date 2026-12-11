import { defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { slugify } from '@/custom/composables/format';
import { useScrollSpy } from '@/custom/composables/use-scroll-spy';

export interface TocEntry {
  id: string;
  label: string;
}

/** Gives every h2 a unique id and returns the table of contents. */
export const buildToc = (root: HTMLElement): TocEntry[] => {
  const used = new Set<string>();
  return [...root.querySelectorAll('h2')].map((heading, index) => {
    let id = heading.id || slugify(heading.textContent ?? '') || `section-${index + 1}`;
    while (used.has(id)) id = `${id}-${index + 1}`;
    used.add(id);
    heading.id = id;
    return { id, label: heading.textContent?.trim() ?? '' };
  });
};

/** Sanitized article content with copy buttons, table of contents and reading progress (CTD 1 F.5). */
export default defineComponent({
  name: 'ArticleBody',
  props: {
    html: { type: String, required: true },
    toc: { type: Boolean, default: true },
  },
  setup(props) {
    const { t } = useI18n();
    const content = ref<HTMLElement | null>(null);
    const progressBar = ref<HTMLElement | null>(null);
    const entries = ref<TocEntry[]>([]);
    const announcement = ref('');
    const active = useScrollSpy(() => entries.value.map(e => e.id));
    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const addCopyButtons = (root: HTMLElement) => {
      for (const pre of root.querySelectorAll('pre')) {
        if (pre.parentElement?.classList.contains('dv-code')) continue;
        const wrapper = document.createElement('div');
        wrapper.className = 'dv-code';
        pre.replaceWith(wrapper);
        wrapper.appendChild(pre);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'dv-code__copy';
        button.textContent = t('custom.blog.copy');
        button.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(pre.textContent ?? '');
            button.textContent = t('custom.blog.copied');
            button.classList.add('is-copied');
            announcement.value = t('custom.blog.copied');
            timers.push(
              setTimeout(() => {
                button.textContent = t('custom.blog.copy');
                button.classList.remove('is-copied');
                announcement.value = '';
              }, 2000),
            );
          } catch {
            // clipboard refused: the code stays selectable
          }
        });
        wrapper.appendChild(button);
      }
    };

    const enhance = async () => {
      await nextTick();
      if (!content.value) return;
      entries.value = buildToc(content.value);
      addCopyButtons(content.value);
    };

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = content.value;
        if (!el || !progressBar.value) return;
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const ratio = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
        progressBar.value.style.transform = `scaleX(${ratio})`;
      });
    };

    watch(() => props.html, enhance);
    onMounted(() => {
      void enhance();
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    });
    onBeforeUnmount(() => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener('scroll', updateProgress);
    });

    return { t$: t, content, progressBar, entries, active, announcement };
  },
});
