import { type ContactMessageStatus } from '@/shared/model/enumerations/contact-message-status.model';
import { type ContactSubject } from '@/shared/model/enumerations/contact-subject.model';
export interface IContactMessage {
  id?: number;
  name?: string;
  email?: string;
  subject?: keyof typeof ContactSubject;
  message?: string;
  status?: keyof typeof ContactMessageStatus;
  createdAt?: Date;
}

export class ContactMessage implements IContactMessage {
  constructor(
    public id?: number,
    public name?: string,
    public email?: string,
    public subject?: keyof typeof ContactSubject,
    public message?: string,
    public status?: keyof typeof ContactMessageStatus,
    public createdAt?: Date,
  ) {}
}
