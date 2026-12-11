import { type MaybeRefOrGetter, onBeforeUnmount, toValue, watchEffect } from 'vue';

const SITE_NAME = 'Devalgas';

const setDescription = (content: string | null) => {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  if (content !== null) meta.content = content;
};

/** Sets the document title and meta description while the page is shown, and restores them afterwards. */
export function usePageMeta(meta: MaybeRefOrGetter<{ title?: string | null; description?: string | null }>): void {
  const previousTitle = document.title;
  const previousDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content ?? null;

  watchEffect(() => {
    const { title, description } = toValue(meta);
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
    if (description) setDescription(description);
  });

  onBeforeUnmount(() => {
    document.title = previousTitle;
    setDescription(previousDescription);
  });
}
