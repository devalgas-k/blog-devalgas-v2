import axios from 'axios';

import {
  type IPublicArticle,
  type IPublicArticleSummary,
  type IPublicCategory,
  type IPublicExpertise,
  type IPublicPage,
  type IPublicProject,
  type IPublicServiceOffering,
  type IPublicTechnology,
} from '@/custom/model/public.model';

const baseApiUrl = 'api/public';

export interface ArticleQuery {
  page?: number;
  size?: number;
  category?: string | null;
  q?: string | null;
}

/** Read-only access to the public content. The home page lists are cached for the session. */
export default class PublicContentExtService {
  private static readonly cache = new Map<string, Promise<unknown>>();

  static clearCache(): void {
    PublicContentExtService.cache.clear();
  }

  private cached<T>(path: string): Promise<T> {
    const key = path;
    if (!PublicContentExtService.cache.has(key)) {
      const request = axios.get<T>(`${baseApiUrl}/${path}`).then(res => res.data);
      request.catch(() => PublicContentExtService.cache.delete(key));
      PublicContentExtService.cache.set(key, request);
    }
    return PublicContentExtService.cache.get(key) as Promise<T>;
  }

  technologies(): Promise<IPublicTechnology[]> {
    return this.cached('technologies');
  }

  expertises(): Promise<IPublicExpertise[]> {
    return this.cached('expertises');
  }

  serviceOfferings(): Promise<IPublicServiceOffering[]> {
    return this.cached('service-offerings');
  }

  projects(): Promise<IPublicProject[]> {
    return this.cached('projects');
  }

  categories(): Promise<IPublicCategory[]> {
    return this.cached('categories');
  }

  async articles(query: ArticleQuery = {}): Promise<IPublicPage<IPublicArticleSummary>> {
    const params: Record<string, string | number> = { page: query.page ?? 0, size: query.size ?? 10 };
    if (query.category) params.category = query.category;
    if (query.q) params.q = query.q;
    const res = await axios.get<IPublicPage<IPublicArticleSummary>>(`${baseApiUrl}/articles`, { params });
    return res.data;
  }

  async article(slug: string): Promise<IPublicArticle> {
    const res = await axios.get<IPublicArticle>(`${baseApiUrl}/articles/${encodeURIComponent(slug)}`);
    return res.data;
  }
}
