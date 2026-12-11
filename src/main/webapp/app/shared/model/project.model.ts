import { type ProjectStatus } from '@/shared/model/enumerations/project-status.model';
import { type ITechnology } from '@/shared/model/technology.model';

export interface IProject {
  id?: number;
  title?: string;
  slug?: string;
  summary?: string;
  contentMd?: string | null;
  contentHtml?: string | null;
  coverPath?: string | null;
  demoUrl?: string | null;
  sourceCodeUrl?: string | null;
  status?: keyof typeof ProjectStatus;
  featured?: boolean;
  startDate?: Date | null;
  endDate?: Date | null;
  displayOrder?: number | null;
  technologieses?: ITechnology[] | null;
}

export class Project implements IProject {
  constructor(
    public id?: number,
    public title?: string,
    public slug?: string,
    public summary?: string,
    public contentMd?: string | null,
    public contentHtml?: string | null,
    public coverPath?: string | null,
    public demoUrl?: string | null,
    public sourceCodeUrl?: string | null,
    public status?: keyof typeof ProjectStatus,
    public featured?: boolean,
    public startDate?: Date | null,
    public endDate?: Date | null,
    public displayOrder?: number | null,
    public technologieses?: ITechnology[] | null,
  ) {
    this.featured = this.featured ?? false;
  }
}
