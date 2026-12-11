import { defineComponent, provide } from 'vue';

import UserService from '@/entities/user/user.service';

import ArticleService from './article/article.service';
import CategoryService from './category/category.service';
import ContactMessageService from './contact-message/contact-message.service';
import CookieConsentService from './cookie-consent/cookie-consent.service';
import ExpertiseService from './expertise/expertise.service';
import NewsletterSubscriptionService from './newsletter-subscription/newsletter-subscription.service';
import ProjectService from './project/project.service';
import ServiceOfferingService from './service-offering/service-offering.service';
import SkillService from './skill/skill.service';
import TagService from './tag/tag.service';
import TechnologyService from './technology/technology.service';
// jhipster-needle-add-entity-service-to-entities-component-import - JHipster will import entities services here

export default defineComponent({
  name: 'Entities',
  setup() {
    provide('userService', () => new UserService());
    provide('skillService', () => new SkillService());
    provide('technologyService', () => new TechnologyService());
    provide('expertiseService', () => new ExpertiseService());
    provide('serviceOfferingService', () => new ServiceOfferingService());
    provide('projectService', () => new ProjectService());
    provide('categoryService', () => new CategoryService());
    provide('tagService', () => new TagService());
    provide('articleService', () => new ArticleService());
    provide('contactMessageService', () => new ContactMessageService());
    provide('newsletterSubscriptionService', () => new NewsletterSubscriptionService());
    provide('cookieConsentService', () => new CookieConsentService());
    // jhipster-needle-add-entity-service-to-entities-component - JHipster will import entities services here
  },
});
