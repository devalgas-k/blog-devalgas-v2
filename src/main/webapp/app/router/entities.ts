import { Authority } from '@/shared/jhipster/constants';
const Entities = () => import('@/entities/entities.vue');

const Skill = () => import('@/entities/skill/skill.vue');
const SkillUpdate = () => import('@/entities/skill/skill-update.vue');
const SkillDetails = () => import('@/entities/skill/skill-details.vue');

const Technology = () => import('@/entities/technology/technology.vue');
const TechnologyUpdate = () => import('@/entities/technology/technology-update.vue');
const TechnologyDetails = () => import('@/entities/technology/technology-details.vue');

const Expertise = () => import('@/entities/expertise/expertise.vue');
const ExpertiseUpdate = () => import('@/entities/expertise/expertise-update.vue');
const ExpertiseDetails = () => import('@/entities/expertise/expertise-details.vue');

const ServiceOffering = () => import('@/entities/service-offering/service-offering.vue');
const ServiceOfferingUpdate = () => import('@/entities/service-offering/service-offering-update.vue');
const ServiceOfferingDetails = () => import('@/entities/service-offering/service-offering-details.vue');

const Project = () => import('@/entities/project/project.vue');
const ProjectUpdate = () => import('@/entities/project/project-update.vue');
const ProjectDetails = () => import('@/entities/project/project-details.vue');

const Category = () => import('@/entities/category/category.vue');
const CategoryUpdate = () => import('@/entities/category/category-update.vue');
const CategoryDetails = () => import('@/entities/category/category-details.vue');

const Tag = () => import('@/entities/tag/tag.vue');
const TagUpdate = () => import('@/entities/tag/tag-update.vue');
const TagDetails = () => import('@/entities/tag/tag-details.vue');

const Article = () => import('@/entities/article/article.vue');
const ArticleUpdate = () => import('@/entities/article/article-update.vue');
const ArticleDetails = () => import('@/entities/article/article-details.vue');

const ContactMessage = () => import('@/entities/contact-message/contact-message.vue');
const ContactMessageUpdate = () => import('@/entities/contact-message/contact-message-update.vue');
const ContactMessageDetails = () => import('@/entities/contact-message/contact-message-details.vue');

const NewsletterSubscription = () => import('@/entities/newsletter-subscription/newsletter-subscription.vue');
const NewsletterSubscriptionUpdate = () => import('@/entities/newsletter-subscription/newsletter-subscription-update.vue');
const NewsletterSubscriptionDetails = () => import('@/entities/newsletter-subscription/newsletter-subscription-details.vue');

const CookieConsent = () => import('@/entities/cookie-consent/cookie-consent.vue');
const CookieConsentUpdate = () => import('@/entities/cookie-consent/cookie-consent-update.vue');
const CookieConsentDetails = () => import('@/entities/cookie-consent/cookie-consent-details.vue');

// jhipster-needle-add-entity-to-router-import - JHipster will import entities to the router here

export default {
  path: '/',
  component: Entities,
  children: [
    {
      path: 'skill',
      name: 'Skill',
      component: Skill,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'skill/new',
      name: 'SkillCreate',
      component: SkillUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'skill/:skillId/edit',
      name: 'SkillEdit',
      component: SkillUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'skill/:skillId/view',
      name: 'SkillView',
      component: SkillDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'technology',
      name: 'Technology',
      component: Technology,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'technology/new',
      name: 'TechnologyCreate',
      component: TechnologyUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'technology/:technologyId/edit',
      name: 'TechnologyEdit',
      component: TechnologyUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'technology/:technologyId/view',
      name: 'TechnologyView',
      component: TechnologyDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'expertise',
      name: 'Expertise',
      component: Expertise,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'expertise/new',
      name: 'ExpertiseCreate',
      component: ExpertiseUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'expertise/:expertiseId/edit',
      name: 'ExpertiseEdit',
      component: ExpertiseUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'expertise/:expertiseId/view',
      name: 'ExpertiseView',
      component: ExpertiseDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'service-offering',
      name: 'ServiceOffering',
      component: ServiceOffering,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'service-offering/new',
      name: 'ServiceOfferingCreate',
      component: ServiceOfferingUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'service-offering/:serviceOfferingId/edit',
      name: 'ServiceOfferingEdit',
      component: ServiceOfferingUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'service-offering/:serviceOfferingId/view',
      name: 'ServiceOfferingView',
      component: ServiceOfferingDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'project',
      name: 'Project',
      component: Project,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'project/new',
      name: 'ProjectCreate',
      component: ProjectUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'project/:projectId/edit',
      name: 'ProjectEdit',
      component: ProjectUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'project/:projectId/view',
      name: 'ProjectView',
      component: ProjectDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'category',
      name: 'Category',
      component: Category,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'category/new',
      name: 'CategoryCreate',
      component: CategoryUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'category/:categoryId/edit',
      name: 'CategoryEdit',
      component: CategoryUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'category/:categoryId/view',
      name: 'CategoryView',
      component: CategoryDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'tag',
      name: 'Tag',
      component: Tag,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'tag/new',
      name: 'TagCreate',
      component: TagUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'tag/:tagId/edit',
      name: 'TagEdit',
      component: TagUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'tag/:tagId/view',
      name: 'TagView',
      component: TagDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'article',
      name: 'Article',
      component: Article,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'article/new',
      name: 'ArticleCreate',
      component: ArticleUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'article/:articleId/edit',
      name: 'ArticleEdit',
      component: ArticleUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'article/:articleId/view',
      name: 'ArticleView',
      component: ArticleDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'contact-message',
      name: 'ContactMessage',
      component: ContactMessage,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'contact-message/new',
      name: 'ContactMessageCreate',
      component: ContactMessageUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'contact-message/:contactMessageId/edit',
      name: 'ContactMessageEdit',
      component: ContactMessageUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'contact-message/:contactMessageId/view',
      name: 'ContactMessageView',
      component: ContactMessageDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'newsletter-subscription',
      name: 'NewsletterSubscription',
      component: NewsletterSubscription,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'newsletter-subscription/new',
      name: 'NewsletterSubscriptionCreate',
      component: NewsletterSubscriptionUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'newsletter-subscription/:newsletterSubscriptionId/edit',
      name: 'NewsletterSubscriptionEdit',
      component: NewsletterSubscriptionUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'newsletter-subscription/:newsletterSubscriptionId/view',
      name: 'NewsletterSubscriptionView',
      component: NewsletterSubscriptionDetails,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'cookie-consent',
      name: 'CookieConsent',
      component: CookieConsent,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'cookie-consent/new',
      name: 'CookieConsentCreate',
      component: CookieConsentUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'cookie-consent/:cookieConsentId/edit',
      name: 'CookieConsentEdit',
      component: CookieConsentUpdate,
      meta: { authorities: [Authority.USER] },
    },
    {
      path: 'cookie-consent/:cookieConsentId/view',
      name: 'CookieConsentView',
      component: CookieConsentDetails,
      meta: { authorities: [Authority.USER] },
    },
    // jhipster-needle-add-entity-to-router - JHipster will add entities to the router here
  ],
};
