import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiBlogCommentBlogComment extends Struct.CollectionTypeSchema {
  collectionName: 'blog_comments';
  info: {
    description: 'Reader comments on Miros Journal posts';
    displayName: 'Blog Comment';
    pluralName: 'blog-comments';
    singularName: 'blog-comment';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    author: Schema.Attribute.String & Schema.Attribute.Required;
    avatar: Schema.Attribute.Media<'images'>;
    blogPost: Schema.Attribute.Relation<
      'manyToOne',
      'api::blog-post.blog-post'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email;
    isApproved: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog-comment.blog-comment'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBlogPostBlogPost extends Struct.CollectionTypeSchema {
  collectionName: 'blog_posts';
  info: {
    description: 'Miros Journal articles and destination stories';
    displayName: 'Blog Post';
    pluralName: 'blog-posts';
    singularName: 'blog-post';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    author: Schema.Attribute.String & Schema.Attribute.Required;
    breadcrumbLabel: Schema.Attribute.String;
    categories: Schema.Attribute.Text;
    closingParagraphs: Schema.Attribute.RichText;
    comments: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog-comment.blog-comment'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Read Story'>;
    date: Schema.Attribute.String & Schema.Attribute.Required;
    excerpt: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    introParagraphs: Schema.Attribute.RichText;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::blog-post.blog-post'
    > &
      Schema.Attribute.Private;
    placement: Schema.Attribute.Enumeration<
      ['featured', 'listing', 'related']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'listing'>;
    popularityScore: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    publishedAtDate: Schema.Attribute.String & Schema.Attribute.Required;
    sectionHeading: Schema.Attribute.String;
    sectionImage: Schema.Attribute.Media<'images'>;
    slug: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiBookingInquiryBookingInquiry
  extends Struct.CollectionTypeSchema {
  collectionName: 'booking_inquiries';
  info: {
    description: 'Property booking and room availability inquiries';
    displayName: 'Booking Inquiry';
    pluralName: 'booking-inquiries';
    singularName: 'booking-inquiry';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    checkIn: Schema.Attribute.String;
    checkOut: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    guests: Schema.Attribute.String;
    inquiryStatus: Schema.Attribute.Enumeration<
      ['new', 'contacted', 'confirmed', 'closed']
    > &
      Schema.Attribute.DefaultTo<'new'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::booking-inquiry.booking-inquiry'
    > &
      Schema.Attribute.Private;
    mobile: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    property: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    room: Schema.Attribute.String;
    source: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'property-booking-search'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    utm_campaign: Schema.Attribute.String;
    utm_content: Schema.Attribute.String;
    utm_medium: Schema.Attribute.String;
    utm_source: Schema.Attribute.String;
    utm_term: Schema.Attribute.String;
  };
}

export interface ApiContactInquiryContactInquiry
  extends Struct.CollectionTypeSchema {
  collectionName: 'contact_inquiries';
  info: {
    description: 'Guest and partner inquiries submitted from Contact Us';
    displayName: 'Contact Inquiry';
    pluralName: 'contact-inquiries';
    singularName: 'contact-inquiry';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email & Schema.Attribute.Required;
    inquiryStatus: Schema.Attribute.Enumeration<
      ['new', 'in_progress', 'resolved']
    > &
      Schema.Attribute.DefaultTo<'new'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::contact-inquiry.contact-inquiry'
    > &
      Schema.Attribute.Private;
    message: Schema.Attribute.Text & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    phone: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    subject: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    utm_campaign: Schema.Attribute.String;
    utm_content: Schema.Attribute.String;
    utm_medium: Schema.Attribute.String;
    utm_source: Schema.Attribute.String;
    utm_term: Schema.Attribute.String;
  };
}

export interface ApiContactUsPageContactUsPage extends Struct.SingleTypeSchema {
  collectionName: 'contact_us_pages';
  info: {
    description: 'Contact Us page configuration, form fields, and office channels';
    displayName: 'Contact Us Page';
    pluralName: 'contact-us-pages';
    singularName: 'contact-us-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    breadcrumbLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    formEyebrow: Schema.Attribute.String;
    formFields: Schema.Attribute.Component<'contact.form-field', true>;
    formHeading: Schema.Attribute.String;
    formHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    formResetLabel: Schema.Attribute.String;
    formSubmitLabel: Schema.Attribute.String;
    formSuccessMessage: Schema.Attribute.Text;
    formSuccessTitle: Schema.Attribute.String;
    hero: Schema.Attribute.Component<'shared.page-hero', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::contact-us-page.contact-us-page'
    > &
      Schema.Attribute.Private;
    officeAddressLines: Schema.Attribute.Text;
    officeTitle: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    sidebarEyebrow: Schema.Attribute.String;
    sidebarHeading: Schema.Attribute.String;
    sidebarHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    sidebarTabs: Schema.Attribute.Component<'contact.tab-panel', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiHomePageHomePage extends Struct.SingleTypeSchema {
  collectionName: 'home_pages';
  info: {
    description: 'Homepage sections, hero, destinations, experiences, offers, testimonials, and CTA';
    displayName: 'Home Page';
    pluralName: 'home-pages';
    singularName: 'home-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    bookingFields: Schema.Attribute.Component<'shared.booking-field', true>;
    bookingSubmitLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaBanner: Schema.Attribute.Component<'shared.cta-banner', false>;
    destinationsEyebrow: Schema.Attribute.String;
    destinationsHeading: Schema.Attribute.String;
    destinationsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    destinationsProperties: Schema.Attribute.Component<
      'shared.property-card',
      true
    >;
    destinationsTabs: Schema.Attribute.Text;
    experiencesCards: Schema.Attribute.Component<'home.experience-card', true>;
    experiencesCtaHref: Schema.Attribute.String;
    experiencesCtaLabel: Schema.Attribute.String;
    experiencesEyebrow: Schema.Attribute.String;
    experiencesHeading: Schema.Attribute.String;
    experiencesHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    heroHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    heroOverlayImage: Schema.Attribute.Media<'images'>;
    heroTitleLines: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::home-page.home-page'
    > &
      Schema.Attribute.Private;
    offersCards: Schema.Attribute.Component<'home.offer-highlight-card', true>;
    offersDescription: Schema.Attribute.Text;
    offersEyebrow: Schema.Attribute.String;
    offersHeadingLines: Schema.Attribute.Text;
    offersHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    pressTickerItems: Schema.Attribute.Component<
      'home.press-ticker-item',
      true
    >;
    publishedAt: Schema.Attribute.DateTime;
    reelsCards: Schema.Attribute.Component<'home.reel-card', true>;
    reelsEyebrow: Schema.Attribute.String;
    reelsHeading: Schema.Attribute.String;
    reelsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    servicesCards: Schema.Attribute.Component<'home.service-card', true>;
    servicesEyebrow: Schema.Attribute.String;
    servicesHeading: Schema.Attribute.String;
    servicesHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    showBookingCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    stayCircleVector: Schema.Attribute.Media<'images'>;
    stayEyebrow: Schema.Attribute.String;
    stayHeadingLines: Schema.Attribute.Text;
    stayHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    stayLead: Schema.Attribute.Text;
    stayPillars: Schema.Attribute.Component<'home.stay-pillar', true>;
    testimonials: Schema.Attribute.Component<'home.testimonial-item', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiJournalPageJournalPage extends Struct.SingleTypeSchema {
  collectionName: 'journal_pages';
  info: {
    description: 'Miros Journal listing and article detail labels and comment form';
    displayName: 'Journal Page';
    pluralName: 'journal-pages';
    singularName: 'journal-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    allHeading: Schema.Attribute.String;
    allHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    breadcrumbLabel: Schema.Attribute.String;
    commentFormCommentPlaceholder: Schema.Attribute.String;
    commentFormEmailPlaceholder: Schema.Attribute.String;
    commentFormHeading: Schema.Attribute.String;
    commentFormNamePlaceholder: Schema.Attribute.String;
    commentFormResetLabel: Schema.Attribute.String;
    commentFormSubmitLabel: Schema.Attribute.String;
    commentFormSuccessMessage: Schema.Attribute.Text;
    commentsHeading: Schema.Attribute.String;
    commentsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaBanner: Schema.Attribute.Component<'shared.cta-banner', false>;
    hero: Schema.Attribute.Component<'shared.page-hero', false>;
    latestHeading: Schema.Attribute.String;
    latestHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    loadMoreLabel: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::journal-page.journal-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    relatedHeading: Schema.Attribute.String;
    relatedHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    sortLabel: Schema.Attribute.String;
    sortOptions: Schema.Attribute.Text;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiLegalPageLegalPage extends Struct.CollectionTypeSchema {
  collectionName: 'legal_pages';
  info: {
    description: 'Privacy, Terms & Conditions, Cancellation, and Cookie policy pages';
    displayName: 'Legal Page';
    pluralName: 'legal-pages';
    singularName: 'legal-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    breadcrumbLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    desktopCopyMaxWidth: Schema.Attribute.Enumeration<['narrow', 'wide']> &
      Schema.Attribute.DefaultTo<'narrow'>;
    headingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::legal-page.legal-page'
    > &
      Schema.Attribute.Private;
    paragraphs: Schema.Attribute.RichText & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    slug: Schema.Attribute.Enumeration<
      [
        'privacy-policy',
        'terms-and-conditions',
        'cancellation-policy',
        'cookie-policy',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiMirosCircleEnquiryMirosCircleEnquiry
  extends Struct.CollectionTypeSchema {
  collectionName: 'miros_circle_enquiries';
  info: {
    description: 'Membership callback and stay enquiries submitted from Miros Circle page';
    displayName: 'Miros Circle Enquiry';
    pluralName: 'miros-circle-enquiries';
    singularName: 'miros-circle-enquiry';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    checkIn: Schema.Attribute.String;
    checkOut: Schema.Attribute.String;
    circleCode: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    destination: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    enquiryStatus: Schema.Attribute.Enumeration<
      ['new', 'contacted', 'converted']
    > &
      Schema.Attribute.DefaultTo<'new'>;
    enquiryType: Schema.Attribute.Enumeration<['stay', 'membership_callback']> &
      Schema.Attribute.DefaultTo<'stay'>;
    fullName: Schema.Attribute.String & Schema.Attribute.Required;
    guests: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::miros-circle-enquiry.miros-circle-enquiry'
    > &
      Schema.Attribute.Private;
    mobile: Schema.Attribute.String & Schema.Attribute.Required;
    project: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    tierInterest: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    utm_campaign: Schema.Attribute.String;
    utm_content: Schema.Attribute.String;
    utm_medium: Schema.Attribute.String;
    utm_source: Schema.Attribute.String;
    utm_term: Schema.Attribute.String;
  };
}

export interface ApiMirosCirclePageMirosCirclePage
  extends Struct.SingleTypeSchema {
  collectionName: 'miros_circle_pages';
  info: {
    description: 'Miros Circle loyalty programme page content and tiers';
    displayName: 'Miros Circle Page';
    pluralName: 'miros-circle-pages';
    singularName: 'miros-circle-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    benefitsDescription: Schema.Attribute.Text;
    benefitsEyebrow: Schema.Attribute.String;
    benefitsFootnote: Schema.Attribute.Text;
    benefitsHeading: Schema.Attribute.String;
    benefitsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    benefitsTiers: Schema.Attribute.Component<'miros-circle.tier-item', true>;
    breadcrumbLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    destinationsDescription: Schema.Attribute.Text;
    destinationsEyebrow: Schema.Attribute.String;
    destinationsHeading: Schema.Attribute.String;
    destinationsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    destinationsItems: Schema.Attribute.Component<
      'miros-circle.destination-card',
      true
    >;
    destinationsOpeningSoon: Schema.Attribute.String;
    faqEyebrow: Schema.Attribute.String;
    faqHeading: Schema.Attribute.String;
    faqHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    faqItems: Schema.Attribute.Component<'shared.faq-item', true>;
    finalBackgroundImage: Schema.Attribute.Media<'images'>;
    finalCtaLabel: Schema.Attribute.String;
    finalEyebrow: Schema.Attribute.String;
    finalHeading: Schema.Attribute.Text;
    finalHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    formCheckInPlaceholder: Schema.Attribute.String;
    formCheckOutPlaceholder: Schema.Attribute.String;
    formCodePlaceholder: Schema.Attribute.String;
    formDescription: Schema.Attribute.Text;
    formDestinationOptions: Schema.Attribute.Text;
    formDestinationPlaceholder: Schema.Attribute.String;
    formDisclaimer: Schema.Attribute.Text;
    formEyebrow: Schema.Attribute.String;
    formFullNamePlaceholder: Schema.Attribute.String;
    formGuestsOptions: Schema.Attribute.Text;
    formGuestsPlaceholder: Schema.Attribute.String;
    formHeading: Schema.Attribute.String;
    formMobilePlaceholder: Schema.Attribute.String;
    formProjectPlaceholder: Schema.Attribute.String;
    formResetLabel: Schema.Attribute.String;
    formSubmitLabel: Schema.Attribute.String;
    formSuccessMessage: Schema.Attribute.Text;
    heroCards: Schema.Attribute.Component<'miros-circle.card-visual', true>;
    heroDesktopImage: Schema.Attribute.Media<'images'>;
    heroHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    heroMobileImage: Schema.Attribute.Media<'images'>;
    heroSubtitle: Schema.Attribute.Text;
    heroTitle: Schema.Attribute.String;
    howToBookEyebrow: Schema.Attribute.String;
    howToBookHeading: Schema.Attribute.String;
    howToBookHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    howToBookSteps: Schema.Attribute.Component<'miros-circle.step-item', true>;
    introCoBrandLabel: Schema.Attribute.String;
    introCoBrandLogo: Schema.Attribute.Media<'images'>;
    introDescription: Schema.Attribute.Text;
    introEyebrow: Schema.Attribute.String;
    introFounderImage: Schema.Attribute.Media<'images'>;
    introFounderName: Schema.Attribute.String;
    introFounderQuote: Schema.Attribute.Text;
    introFounderRole: Schema.Attribute.String;
    introHeading: Schema.Attribute.String;
    introHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    introHighlights: Schema.Attribute.Component<
      'miros-circle.highlight-item',
      true
    >;
    joinCallHref: Schema.Attribute.String;
    joinCallPrompt: Schema.Attribute.String;
    joinConsentLabel: Schema.Attribute.Text;
    joinDescription: Schema.Attribute.Text;
    joinEmailPlaceholder: Schema.Attribute.String;
    joinEyebrow: Schema.Attribute.String;
    joinFormHeading: Schema.Attribute.String;
    joinFullNamePlaceholder: Schema.Attribute.String;
    joinHeading: Schema.Attribute.Text;
    joinHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    joinMobilePlaceholder: Schema.Attribute.String;
    joinSubmitLabel: Schema.Attribute.String;
    joinSuccessMessage: Schema.Attribute.Text;
    joinTierOptions: Schema.Attribute.Text;
    joinTierPlaceholder: Schema.Attribute.String;
    joinWays: Schema.Attribute.Component<'miros-circle.join-way', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::miros-circle-page.miros-circle-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    stickyCtaLabel: Schema.Attribute.String;
    stickyTabs: Schema.Attribute.Component<'property.section-tab', true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiOfferOffer extends Struct.CollectionTypeSchema {
  collectionName: 'offers';
  info: {
    description: 'Seasonal offers and packages';
    displayName: 'Offer';
    pluralName: 'offers';
    singularName: 'offer';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    blackoutDates: Schema.Attribute.String;
    bookBy: Schema.Attribute.String;
    categoryTab: Schema.Attribute.Enumeration<
      [
        'Long stays',
        'Early bird',
        'Weekend',
        'Celebrations',
        'Family',
        'Book direct',
      ]
    > &
      Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    eligibleHotels: Schema.Attribute.Component<'offers.eligible-hotel', true>;
    eyebrow: Schema.Attribute.String & Schema.Attribute.Required;
    hotelsSummary: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    inclusions: Schema.Attribute.Text;
    isFeatured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::offer.offer'> &
      Schema.Attribute.Private;
    minimumStay: Schema.Attribute.String;
    promoCode: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slugId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    stayDates: Schema.Attribute.String;
    stayTill: Schema.Attribute.String;
    summary: Schema.Attribute.Text & Schema.Attribute.Required;
    terms: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    validityLine: Schema.Attribute.String;
  };
}

export interface ApiOffersPageOffersPage extends Struct.SingleTypeSchema {
  collectionName: 'offers_pages';
  info: {
    description: 'Offers page hero, headings, filters, and reservations help strip';
    displayName: 'Offers Page';
    pluralName: 'offers-pages';
    singularName: 'offers-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    allHotelsOption: Schema.Attribute.String;
    allOffersEyebrow: Schema.Attribute.String;
    allOffersHeading: Schema.Attribute.String;
    allOffersHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    allOffersTabs: Schema.Attribute.Text;
    breadcrumbLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    featuredEyebrow: Schema.Attribute.String;
    featuredHeading: Schema.Attribute.String;
    featuredHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    helpStripDescription: Schema.Attribute.Text;
    helpStripEmailHref: Schema.Attribute.String;
    helpStripEmailLabel: Schema.Attribute.String;
    helpStripHeading: Schema.Attribute.String;
    helpStripHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    helpStripPhoneHref: Schema.Attribute.String;
    helpStripPhoneLabel: Schema.Attribute.String;
    hero: Schema.Attribute.Component<'shared.page-hero', false>;
    hotelFilterLabel: Schema.Attribute.String;
    loadMoreLabel: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::offers-page.offers-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiOurStoryPageOurStoryPage extends Struct.SingleTypeSchema {
  collectionName: 'our_story_pages';
  info: {
    description: 'Our Story page sections, founders, beliefs, and islands';
    displayName: 'Our Story Page';
    pluralName: 'our-story-pages';
    singularName: 'our-story-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    beginningDescription: Schema.Attribute.Text;
    beginningEyebrow: Schema.Attribute.String;
    beginningHeadingLines: Schema.Attribute.Text;
    beginningHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    breadcrumbLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaBanner: Schema.Attribute.Component<'shared.cta-banner', false>;
    founders: Schema.Attribute.Component<'our-story.founder-item', true>;
    foundersEyebrow: Schema.Attribute.String;
    foundersHeading: Schema.Attribute.String;
    foundersHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    hero: Schema.Attribute.Component<'shared.page-hero', false>;
    islandsCards: Schema.Attribute.Component<'shared.property-card', true>;
    islandsEyebrow: Schema.Attribute.String;
    islandsHeading: Schema.Attribute.String;
    islandsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::our-story-page.our-story-page'
    > &
      Schema.Attribute.Private;
    originBody: Schema.Attribute.Text;
    originEyebrow: Schema.Attribute.String;
    originHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    originHeadline: Schema.Attribute.String;
    originImage: Schema.Attribute.Media<'images'>;
    originStatement: Schema.Attribute.Text;
    promiseClosingLine: Schema.Attribute.String;
    promiseEyebrow: Schema.Attribute.String;
    promiseHeadingLines: Schema.Attribute.Text;
    promiseHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    promiseItems: Schema.Attribute.Component<'our-story.promise-item', true>;
    promiseMobileHeading: Schema.Attribute.String;
    promiseSubtitle: Schema.Attribute.Text;
    propertyIntroCollageDesktop: Schema.Attribute.Media<'images'>;
    propertyIntroCollageMobile: Schema.Attribute.Media<'images'>;
    propertyIntroDescription: Schema.Attribute.Text;
    propertyIntroEyebrow: Schema.Attribute.String;
    propertyIntroHeadingLines: Schema.Attribute.Text;
    propertyIntroHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    propertyIntroMobileHeading: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPressArticlePressArticle
  extends Struct.CollectionTypeSchema {
  collectionName: 'press_articles';
  info: {
    description: 'Press releases, print features, and digital coverage';
    displayName: 'Press Article';
    pluralName: 'press-articles';
    singularName: 'press-article';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    category: Schema.Attribute.Enumeration<
      ['Press Release', 'Print', 'Digital']
    > &
      Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Read Story'>;
    date: Schema.Attribute.String & Schema.Attribute.Required;
    excerpt: Schema.Attribute.Text & Schema.Attribute.Required;
    fullStory: Schema.Attribute.RichText;
    image: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::press-article.press-article'
    > &
      Schema.Attribute.Private;
    publication: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    slugId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPressMediaPagePressMediaPage
  extends Struct.SingleTypeSchema {
  collectionName: 'press_media_pages';
  info: {
    description: 'Press & Media listing page copy, tabs, and media contact';
    displayName: 'Press & Media Page';
    pluralName: 'press-media-pages';
    singularName: 'press-media-page';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    breadcrumbLabel: Schema.Attribute.String;
    contactCardEmail: Schema.Attribute.String;
    contactCardEmailHref: Schema.Attribute.String;
    contactCardEyebrow: Schema.Attribute.String;
    contactCardHeading: Schema.Attribute.String;
    contactCardHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    contactCardPhoneHref: Schema.Attribute.String;
    contactCardPhoneLabel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaBanner: Schema.Attribute.Component<'shared.cta-banner', false>;
    hero: Schema.Attribute.Component<'shared.page-hero', false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::press-media-page.press-media-page'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    searchPlaceholderDesktop: Schema.Attribute.String;
    searchPlaceholderMobile: Schema.Attribute.String;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    tabs: Schema.Attribute.Text;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiPropertyProperty extends Struct.CollectionTypeSchema {
  collectionName: 'properties';
  info: {
    description: 'MIROS Hospitality properties and resorts';
    displayName: 'Property';
    pluralName: 'properties';
    singularName: 'property';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    bookingFields: Schema.Attribute.Component<'shared.booking-field', true>;
    bookingSubmitLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Search'>;
    breadcrumbLabel: Schema.Attribute.String;
    city: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ctaBanner: Schema.Attribute.Component<'shared.cta-banner', false>;
    destinationConnectedLabel: Schema.Attribute.String;
    destinationConnectedPlaces: Schema.Attribute.String;
    destinationDescription: Schema.Attribute.Text;
    destinationEyebrow: Schema.Attribute.String;
    destinationHeading: Schema.Attribute.String;
    destinationHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    destinationImage: Schema.Attribute.Media<'images'>;
    experiencesCards: Schema.Attribute.Component<
      'property.experience-card',
      true
    >;
    experiencesEyebrow: Schema.Attribute.String;
    experiencesHeading: Schema.Attribute.String;
    experiencesHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    experiencesMobileEyebrow: Schema.Attribute.String;
    experiencesMobileHeading: Schema.Attribute.String;
    experiencesNote: Schema.Attribute.String;
    faqEyebrow: Schema.Attribute.String;
    faqHeading: Schema.Attribute.String;
    faqHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    faqItems: Schema.Attribute.Component<'shared.faq-item', true>;
    galleryBottomWideImage: Schema.Attribute.Media<'images'>;
    galleryCtaLabel: Schema.Attribute.String;
    galleryEyebrow: Schema.Attribute.String;
    galleryHeading: Schema.Attribute.String;
    galleryHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    galleryMainImage: Schema.Attribute.Media<'images'>;
    galleryTopLeftImage: Schema.Attribute.Media<'images'>;
    galleryTopRightImage: Schema.Attribute.Media<'images'>;
    heroHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    introDescription: Schema.Attribute.Text;
    introDesktopImage: Schema.Attribute.Media<'images'>;
    introEyebrow: Schema.Attribute.String;
    introHeading: Schema.Attribute.Text;
    introHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    introMobileImage: Schema.Attribute.Media<'images'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::property.property'
    > &
      Schema.Attribute.Private;
    locationCityLabel: Schema.Attribute.String;
    locationEyebrow: Schema.Attribute.String;
    locationHeading: Schema.Attribute.String;
    locationHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    locationLabel: Schema.Attribute.String & Schema.Attribute.Required;
    locationLatitude: Schema.Attribute.Float;
    locationLongitude: Schema.Attribute.Float;
    locationMapImage: Schema.Attribute.Media<'images'>;
    locationMarkerLabel: Schema.Attribute.String;
    locationParkLabel: Schema.Attribute.String;
    locationRoadLabel1: Schema.Attribute.String;
    locationRoadLabel2: Schema.Attribute.String;
    locationRows: Schema.Attribute.Component<'property.location-row', true>;
    locationScaleLabel: Schema.Attribute.String;
    moreExperiences: Schema.Attribute.Component<
      'property.more-experience-item',
      true
    >;
    moreExperiencesHeading: Schema.Attribute.String;
    offersCards: Schema.Attribute.Component<'home.offer-highlight-card', true>;
    offersCtaHref: Schema.Attribute.String;
    offersCtaLabel: Schema.Attribute.String;
    offersDescription: Schema.Attribute.Text;
    offersEyebrow: Schema.Attribute.String;
    offersHeadingLines: Schema.Attribute.Text;
    offersHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    overlayImage: Schema.Attribute.Media<'images'>;
    primaryImage: Schema.Attribute.Media<'images'>;
    propertyName: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    publishStatus: Schema.Attribute.Enumeration<['published', 'draft']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'published'>;
    rooms: Schema.Attribute.Component<'property.room', true>;
    roomsEyebrow: Schema.Attribute.String;
    roomsHeading: Schema.Attribute.String;
    roomsHeadingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    sectionTabs: Schema.Attribute.Component<'property.section-tab', true>;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    showBookingCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    slug: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    sortOrder: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface ApiSiteSettingSiteSetting extends Struct.SingleTypeSchema {
  collectionName: 'site_settings';
  info: {
    description: 'Global header, footer, cookie consent, and default SEO';
    displayName: 'Site Setting';
    pluralName: 'site-settings';
    singularName: 'site-setting';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    cookiePopup: Schema.Attribute.Component<'navigation.cookie-popup', false>;
    copyright: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    footerColumns: Schema.Attribute.Component<'navigation.footer-column', true>;
    footerLogo: Schema.Attribute.Media<'images'>;
    footerTagline: Schema.Attribute.String;
    headerCta: Schema.Attribute.Component<'shared.cta-link', false>;
    headerLogo: Schema.Attribute.Media<'images'>;
    headerNavItems: Schema.Attribute.Component<'navigation.nav-item', true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'api::site-setting.site-setting'
    > &
      Schema.Attribute.Private;
    poweredBy: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false>;
    showHeaderCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.String;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::blog-comment.blog-comment': ApiBlogCommentBlogComment;
      'api::blog-post.blog-post': ApiBlogPostBlogPost;
      'api::booking-inquiry.booking-inquiry': ApiBookingInquiryBookingInquiry;
      'api::contact-inquiry.contact-inquiry': ApiContactInquiryContactInquiry;
      'api::contact-us-page.contact-us-page': ApiContactUsPageContactUsPage;
      'api::home-page.home-page': ApiHomePageHomePage;
      'api::journal-page.journal-page': ApiJournalPageJournalPage;
      'api::legal-page.legal-page': ApiLegalPageLegalPage;
      'api::miros-circle-enquiry.miros-circle-enquiry': ApiMirosCircleEnquiryMirosCircleEnquiry;
      'api::miros-circle-page.miros-circle-page': ApiMirosCirclePageMirosCirclePage;
      'api::offer.offer': ApiOfferOffer;
      'api::offers-page.offers-page': ApiOffersPageOffersPage;
      'api::our-story-page.our-story-page': ApiOurStoryPageOurStoryPage;
      'api::press-article.press-article': ApiPressArticlePressArticle;
      'api::press-media-page.press-media-page': ApiPressMediaPagePressMediaPage;
      'api::property.property': ApiPropertyProperty;
      'api::site-setting.site-setting': ApiSiteSettingSiteSetting;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
