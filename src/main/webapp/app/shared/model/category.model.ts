export interface ICategory {
  id?: number;
  name?: string;
  slug?: string;
  description?: string | null;
}

export class Category implements ICategory {
  constructor(
    public id?: number,
    public name?: string,
    public slug?: string,
    public description?: string | null,
  ) {}
}
