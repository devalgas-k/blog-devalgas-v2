/** Resolves a media path: full https URLs are kept, other paths are served from `content/media/` (CTR 1, N2). */
export function mediaUrl(path: string | null | undefined): string | null {
  if (!path || !path.trim()) return null;
  const value = path.trim();
  if (/^https:\/\//i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return null;
  return `/content/media/${value.replace(/^\/+/, '').replace(/^content\/media\//, '')}`;
}

/** Hides an image that failed to load, so a broken media path never shows the browser's broken-image icon. */
export function hideOnError(event: Event): void {
  (event.target as HTMLElement).hidden = true;
}
