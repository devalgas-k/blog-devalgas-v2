import '@/custom/styles/brand.scss';

export const LOGO_URL = '/content/images/logo-app.png';
export const THEME_COLOR = '#002b36';

const upsertLink = (rel: string, attributes: Record<string, string>) => {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  for (const [name, value] of Object.entries(attributes)) link.setAttribute(name, value);
};

/**
 * Applies the Devalgas brand to the whole application (CTR 1 v1.1, B.4): favicon, touch icon and theme colour.
 * The back-office navbar logo is replaced by `brand.scss`.
 */
export function applyBrand(): void {
  if (typeof document === 'undefined') return;
  upsertLink('icon', { href: LOGO_URL, type: 'image/png', sizes: '192x192' });
  upsertLink('apple-touch-icon', { href: LOGO_URL });
  let meta = document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLOR;
}
