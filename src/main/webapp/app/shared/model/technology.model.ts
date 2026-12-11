import { type TechnologyCategory } from '@/shared/model/enumerations/technology-category.model';
import { type IProject } from '@/shared/model/project.model';

export interface ITechnology {
  id?: number;
  name?: string;
  category?: keyof typeof TechnologyCategory;
  logoPath?: string | null;
  websiteUrl?: string | null;
  displayOrder?: number | null;
  active?: boolean;
  projectses?: IProject[] | null;
}

export class Technology implements ITechnology {
  constructor(
    public id?: number,
    public name?: string,
    public category?: keyof typeof TechnologyCategory,
    public logoPath?: string | null,
    public websiteUrl?: string | null,
    public displayOrder?: number | null,
    public active?: boolean,
    public projectses?: IProject[] | null,
  ) {
    this.active = this.active ?? false;
  }
}
