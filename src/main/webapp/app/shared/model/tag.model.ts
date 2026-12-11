import { type IArticle } from '@/shared/model/article.model';

export interface ITag {
  id?: number;
  name?: string;
  slug?: string;
  articleses?: IArticle[] | null;
}

export class Tag implements ITag {
  constructor(
    public id?: number,
    public name?: string,
    public slug?: string,
    public articleses?: IArticle[] | null,
  ) {}
}
