import { type ICategory } from '@/shared/model/category.model';
import { type ArticleStatus } from '@/shared/model/enumerations/article-status.model';
import { type ITag } from '@/shared/model/tag.model';

export interface IArticle {
  id?: number;
  title?: string;
  slug?: string;
  excerpt?: string;
  contentMd?: string;
  contentHtml?: string;
  renderVersion?: number;
  coverPath?: string | null;
  status?: keyof typeof ArticleStatus;
  publishedAt?: Date | null;
  updatedAt?: Date;
  readingTime?: number | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  category?: ICategory;
  tagses?: ITag[] | null;
}

export class Article implements IArticle {
  constructor(
    public id?: number,
    public title?: string,
    public slug?: string,
    public excerpt?: string,
    public contentMd?: string,
    public contentHtml?: string,
    public renderVersion?: number,
    public coverPath?: string | null,
    public status?: keyof typeof ArticleStatus,
    public publishedAt?: Date | null,
    public updatedAt?: Date,
    public readingTime?: number | null,
    public seoTitle?: string | null,
    public seoDescription?: string | null,
    public category?: ICategory,
    public tagses?: ITag[] | null,
  ) {}
}
