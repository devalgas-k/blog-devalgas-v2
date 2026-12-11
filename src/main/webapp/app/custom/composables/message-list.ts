/**
 * Reads a list from the i18n messages. Until the locale file is loaded, vue-i18n returns the key itself (a string),
 * so anything that is not an array becomes an empty list instead of breaking the render.
 */
export const asMessageList = <T = unknown>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);
