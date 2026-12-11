import { type ContactSubject } from '@/shared/model/enumerations/contact-subject.model';
import { type CookieConsentAction } from '@/shared/model/enumerations/cookie-consent-action.model';
import { type ProjectStatus } from '@/shared/model/enumerations/project-status.model';
import { type ServiceType } from '@/shared/model/enumerations/service-type.model';
import { type TechnologyCategory } from '@/shared/model/enumerations/technology-category.model';

/** Public DTOs served by `api/public/**` (CTR 1, B.2). */
export interface IPublicTechnology {
  id: number;
  name: string;
  category: keyof typeof TechnologyCategory;
  logoPath?: string | null;
  websiteUrl?: string | null;
}

export interface IPublicExpertise {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon?: string | null;
}

export interface IPublicServiceOffering {
  id: number;
  title: string;
  slug: string;
  type: keyof typeof ServiceType;
  description: string;
  priceFrom?: number | null;
  currency?: string | null;
  priceLabel?: string | null;
}

export interface IPublicProject {
  id: number;
  title: string;
  slug: string;
  summary: string;
  contentHtml?: string | null;
  coverPath?: string | null;
  demoUrl?: string | null;
  sourceCodeUrl?: string | null;
  status: keyof typeof ProjectStatus;
  featured: boolean;
  startDate?: string | null;
  endDate?: string | null;
  technologies: IPublicTechnology[];
}

export interface IPublicCategory {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
}

export interface IPublicTag {
  id: number;
  name: string;
  slug: string;
}

export interface IPublicArticleSummary {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  coverPath?: string | null;
  publishedAt?: string | null;
  readingTime?: number | null;
  category?: IPublicCategory | null;
  tags: IPublicTag[];
}

export interface IPublicArticleLink {
  title: string;
  slug: string;
}

export interface IPublicArticle extends IPublicArticleSummary {
  contentHtml: string;
  updatedAt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  previous?: IPublicArticleLink | null;
  next?: IPublicArticleLink | null;
}

export interface IPublicPage<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface IContactRequest {
  name: string;
  email: string;
  subject: keyof typeof ContactSubject;
  message: string;
  consent: boolean;
  website: string;
}

export interface ICookieConsentRequest {
  visitorKey: string;
  policyVersion: string;
  analytics: boolean;
  action: keyof typeof CookieConsentAction;
}
