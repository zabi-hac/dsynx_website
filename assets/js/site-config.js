/**
 * DSYNZ — Site-wide configuration (forms, integrations)
 */
export const SITE_PORTAL = {
  /** Public blog API on the DSYNZ portal — published posts only */
  publicBlogUrl: 'https://portal.dsynz.com/api/public/blog',
  /** Insights / newsletter signups → CRM leads */
  publicInsightsSubscriptionUrl: 'https://portal.dsynz.com/api/public/insights-subscriptions',
  publicBlogTagsUrl: 'https://portal.dsynz.com/api/public/blog-tags',
  /** Public website CMS — work projects, gallery images, testimonials */
  publicWebsiteUrl: 'https://portal.dsynz.com/api/public/website',
  publicWorkUrl: 'https://portal.dsynz.com/api/public/work',
  publicWorkImagesUrl: 'https://portal.dsynz.com/api/public/work-images',
  publicTestimonialsUrl: 'https://portal.dsynz.com/api/public/testimonials',
};

export const SITE_FORMS = {
  /** FormSubmit.co recipient — activate via first submission email */
  contactEndpoint: 'https://formsubmit.co/ajax/hello@dsynz.com',
  newsletterEndpoint: 'https://formsubmit.co/ajax/hello@dsynz.com',
  contactSubject: 'New enquiry from DSYNZ website',
  newsletterSubject: 'New newsletter subscription — DSYNZ',
};
