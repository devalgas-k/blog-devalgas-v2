import { type SkillCategory } from '@/shared/model/enumerations/skill-category.model';
export interface ISkill {
  id?: number;
  name?: string;
  description?: string | null;
  category?: keyof typeof SkillCategory;
  icon?: string | null;
  displayOrder?: number | null;
  active?: boolean;
}

export class Skill implements ISkill {
  constructor(
    public id?: number,
    public name?: string,
    public description?: string | null,
    public category?: keyof typeof SkillCategory,
    public icon?: string | null,
    public displayOrder?: number | null,
    public active?: boolean,
  ) {
    this.active = this.active ?? false;
  }
}
