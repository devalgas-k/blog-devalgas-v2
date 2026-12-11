export interface IExpertise {
  id?: number;
  title?: string;
  slug?: string;
  description?: string;
  icon?: string | null;
  displayOrder?: number | null;
  active?: boolean;
}

export class Expertise implements IExpertise {
  constructor(
    public id?: number,
    public title?: string,
    public slug?: string,
    public description?: string,
    public icon?: string | null,
    public displayOrder?: number | null,
    public active?: boolean,
  ) {
    this.active = this.active ?? false;
  }
}
