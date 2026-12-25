import type { Schema, Struct } from '@strapi/strapi';

export interface ContactChannelItem extends Struct.ComponentSchema {
  collectionName: 'components_contact_channel_items';
  info: {
    description: 'Phone or email contact channel';
    displayName: 'Contact Channel';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['phone', 'email']> &
      Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactFormField extends Struct.ComponentSchema {
  collectionName: 'components_contact_form_fields';
  info: {
    description: 'Configurable contact form input field';
    displayName: 'Contact Form Field';
  };
  attributes: {
    fieldId: Schema.Attribute.Enumeration<
      ['name', 'email', 'subject', 'phone', 'message']
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String & Schema.Attribute.Required;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    type: Schema.Attribute.Enumeration<['text', 'email', 'tel', 'textarea']> &
      Schema.Attribute.Required;
  };
}

export interface ContactTabPanel extends Struct.ComponentSchema {
  collectionName: 'components_contact_tab_panels';
  info: {
    description: 'Contact sidebar tab panel';
    displayName: 'Contact Tab Panel';
  };
  attributes: {
    channels: Schema.Attribute.Component<'contact.channel-item', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tabId: Schema.Attribute.Enumeration<['reservations', 'partner', 'press']> &
      Schema.Attribute.Required;
  };
}

export interface HomeExperienceCard extends Struct.ComponentSchema {
  collectionName: 'components_home_experience_cards';
  info: {
    description: 'Curated experience bento card';
    displayName: 'Experience Card';
  };
  attributes: {
    cardId: Schema.Attribute.Enumeration<
      ['explore', 'indulge', 'unwind', 'connect']
    > &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    titleLines: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HomeOfferHighlightCard extends Struct.ComponentSchema {
  collectionName: 'components_home_offer_highlight_cards';
  info: {
    description: 'Offer summary card on homepage or property page';
    displayName: 'Offer Highlight Card';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'View offer'>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    inclusionsLine: Schema.Attribute.Text;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    tag: Schema.Attribute.String & Schema.Attribute.Required;
    termsLine: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomePressTickerItem extends Struct.ComponentSchema {
  collectionName: 'components_home_press_ticker_items';
  info: {
    description: 'Press publication highlight item';
    displayName: 'Press Ticker Item';
  };
  attributes: {
    excerpt: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    logoStyle: Schema.Attribute.Enumeration<
      [
        'bw',
        'business-standard',
        'financial-express',
        'forbes',
        'hotelier-india',
      ]
    > &
      Schema.Attribute.Required;
    publication: Schema.Attribute.String & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeReelCard extends Struct.ComponentSchema {
  collectionName: 'components_home_reel_cards';
  info: {
    description: 'Social reel card';
    displayName: 'Reel Card';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    viewsLabel: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_home_service_cards';
  info: {
    description: 'Thoughtful hospitality service card';
    displayName: 'Service Card';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    numeral: Schema.Attribute.String & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeStayPillar extends Struct.ComponentSchema {
  collectionName: 'components_home_stay_pillars';
  info: {
    description: 'Pillar item in More Than a Stay section';
    displayName: 'Stay Pillar';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomeTestimonialItem extends Struct.ComponentSchema {
  collectionName: 'components_home_testimonial_items';
  info: {
    description: 'Guest testimonial quote';
    displayName: 'Testimonial Item';
  };
  attributes: {
    author: Schema.Attribute.String & Schema.Attribute.Required;
    location: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleCardVisual extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_card_visuals';
  info: {
    description: 'Membership card visual tier details';
    displayName: 'Card Visual';
  };
  attributes: {
    cardNumber: Schema.Attribute.String & Schema.Attribute.Required;
    memberNoLabel: Schema.Attribute.String & Schema.Attribute.Required;
    tierId: Schema.Attribute.Enumeration<['member', 'gold', 'black']> &
      Schema.Attribute.Required;
    tierLabel: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleDestinationCard extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_destination_cards';
  info: {
    description: 'Participating Miros Circle destination card';
    displayName: 'Circle Destination Card';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleHighlightItem extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_highlight_items';
  info: {
    description: 'Numbered overview highlight in Miros Circle';
    displayName: 'Circle Highlight Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleJoinWay extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_join_ways';
  info: {
    description: 'How to join Miros Circle item';
    displayName: 'Join Way Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleStepItem extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_step_items';
  info: {
    description: 'Timeline step in Miros Circle booking flow';
    displayName: 'How To Book Step';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleTierBenefitRow extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_tier_benefit_rows';
  info: {
    description: 'Single privilege row in a membership tier card';
    displayName: 'Tier Benefit Row';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      ['nights', 'access', 'savings', 'dining', 'checkin']
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MirosCircleTierItem extends Struct.ComponentSchema {
  collectionName: 'components_miros_circle_tier_items';
  info: {
    description: 'Miros Circle tier configuration';
    displayName: 'Membership Tier';
  };
  attributes: {
    cardVisual: Schema.Attribute.Component<'miros-circle.card-visual', false>;
    ctaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    featuredBadge: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    rows: Schema.Attribute.Component<'miros-circle.tier-benefit-row', true>;
    tierId: Schema.Attribute.Enumeration<['gold', 'black', 'member']> &
      Schema.Attribute.Required;
  };
}

export interface NavigationCookiePopup extends Struct.ComponentSchema {
  collectionName: 'components_navigation_cookie_popups';
  info: {
    description: 'Cookie consent banner copy and actions';
    displayName: 'Cookie Popup';
  };
  attributes: {
    acceptLabel: Schema.Attribute.String & Schema.Attribute.Required;
    closeAriaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    denyLabel: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_navigation_footer_columns';
  info: {
    description: 'Footer navigation column';
    displayName: 'Footer Column';
  };
  attributes: {
    links: Schema.Attribute.Component<'navigation.footer-link', true>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_navigation_footer_links';
  info: {
    description: 'Link inside a footer column';
    displayName: 'Footer Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Enumeration<
      ['instagram', 'facebook', 'linkedin', 'twitter', 'youtube']
    >;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationNavItem extends Struct.ComponentSchema {
  collectionName: 'components_navigation_nav_items';
  info: {
    description: 'Top-level navigation item with optional dropdown';
    displayName: 'Nav Item';
  };
  attributes: {
    dropdownItems: Schema.Attribute.Component<'navigation.nav-sub-link', true>;
    dropdownTitle: Schema.Attribute.String;
    href: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationNavSubLink extends Struct.ComponentSchema {
  collectionName: 'components_navigation_nav_sub_links';
  info: {
    description: 'Dropdown link under a header menu item';
    displayName: 'Nav Sub Link';
  };
  attributes: {
    column: Schema.Attribute.Enumeration<['a', 'b']>;
    description: Schema.Attribute.String;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OffersEligibleHotel extends Struct.ComponentSchema {
  collectionName: 'components_offers_eligible_hotels';
  info: {
    description: 'Participating MIROS property for an offer';
    displayName: 'Eligible Hotel';
  };
  attributes: {
    location: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OurStoryFounderItem extends Struct.ComponentSchema {
  collectionName: 'components_our_story_founder_items';
  info: {
    description: 'Founder profile with portrait and quote';
    displayName: 'Founder Item';
  };
  attributes: {
    bio: Schema.Attribute.Text & Schema.Attribute.Required;
    layout: Schema.Attribute.Enumeration<['text-left', 'text-right']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'text-left'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    portrait: Schema.Attribute.Media<'images'>;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OurStoryPromiseItem extends Struct.ComponentSchema {
  collectionName: 'components_our_story_promise_items';
  info: {
    description: 'Accordion item in Our Story belief section';
    displayName: 'Promise Item';
  };
  attributes: {
    closedImage: Schema.Attribute.Media<'images'>;
    numeral: Schema.Attribute.String & Schema.Attribute.Required;
    openImage: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PropertyExperienceCard extends Struct.ComponentSchema {
  collectionName: 'components_property_experience_cards';
  info: {
    description: 'Curated experience card on a property page';
    displayName: 'Property Experience Card';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    eyebrow: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PropertyLocationRow extends Struct.ComponentSchema {
  collectionName: 'components_property_location_rows';
  info: {
    description: 'Airport, rail, or road connectivity row';
    displayName: 'Location Row';
  };
  attributes: {
    category: Schema.Attribute.String & Schema.Attribute.Required;
    details: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface PropertyMoreExperienceItem extends Struct.ComponentSchema {
  collectionName: 'components_property_more_experience_items';
  info: {
    description: 'Additional experience item below the main experience tiles';
    displayName: 'More Experience Item';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PropertyRoom extends Struct.ComponentSchema {
  collectionName: 'components_property_rooms';
  info: {
    description: 'Room or cottage category on a property page';
    displayName: 'Property Room';
  };
  attributes: {
    amenities: Schema.Attribute.Component<'property.room-amenity', true>;
    ctaLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Book Room'>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    detailsSummary: Schema.Attribute.String & Schema.Attribute.Required;
    galleryImages: Schema.Attribute.Media<'images', true>;
    image: Schema.Attribute.Media<'images'>;
    modalCtaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Continue booking'>;
    modalCtaUrl: Schema.Attribute.String;
    modalRateUnit: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    priceSuffix: Schema.Attribute.String & Schema.Attribute.Required;
    showModalCta: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    specifications: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PropertyRoomAmenity extends Struct.ComponentSchema {
  collectionName: 'components_property_room_amenities';
  info: {
    description: 'Amenity icon and label for a property room';
    displayName: 'Room Amenity';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'balcony',
        'wifi',
        'ac',
        'living-room',
        'workspace',
        'pet-friendly',
        'tv',
        'minibar',
        'coffee',
        'wardrobe',
        'bath',
        'dining',
      ]
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PropertySectionTab extends Struct.ComponentSchema {
  collectionName: 'components_property_section_tabs';
  info: {
    description: 'Sticky navigation anchor tab';
    displayName: 'Section Tab';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    tabId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedBookingField extends Struct.ComponentSchema {
  collectionName: 'components_shared_booking_fields';
  info: {
    description: 'Search bar input field configuration';
    displayName: 'Booking Field';
  };
  attributes: {
    defaultValue: Schema.Attribute.String;
    fieldId: Schema.Attribute.Enumeration<
      ['destination', 'property', 'checkIn', 'checkOut', 'guests']
    > &
      Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    options: Schema.Attribute.Text;
    placeholder: Schema.Attribute.String & Schema.Attribute.Required;
    showChevron: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedCtaBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_banners';
  info: {
    description: 'Full-width call-to-action banner';
    displayName: 'CTA Banner';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    ctaHref: Schema.Attribute.String & Schema.Attribute.Required;
    ctaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    headingLines: Schema.Attribute.Text & Schema.Attribute.Required;
    headingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    secondaryCtaHref: Schema.Attribute.String;
    secondaryCtaLabel: Schema.Attribute.String;
  };
}

export interface SharedCtaLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_cta_links';
  info: {
    description: 'Button or navigation CTA link';
    displayName: 'CTA Link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    description: 'Frequently asked question and answer';
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
    slugId: Schema.Attribute.String;
  };
}

export interface SharedLeadModal extends Struct.ComponentSchema {
  collectionName: 'components_shared_lead_modals';
  info: {
    description: 'Popup lead enquiry modal content';
    displayName: 'Lead Modal';
  };
  attributes: {
    cityLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'City *'>;
    cityPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter your city'>;
    description: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'Fill in the details to unlock exclusive offers, a discount of up to 35% and indulgent experiences.'>;
    disclaimer: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'By submitting, you agree to be contacted by MIROS Hospitality about your enquiry.'>;
    eyebrow: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'EXCLUSIVE OFFERS'>;
    guestOptions: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'1 Guest, 2 Guests, 3 Guests, 4 Guests, 5 Guests, 6+ Guests'>;
    guestsLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'No. of Guests *'>;
    guestsPlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Select number of guests'>;
    heading: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Elevate your Goa getaway with exclusive offers at Miros Goa.'>;
    image: Schema.Attribute.Media<'images'>;
    nameLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Name *'>;
    namePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter your full name'>;
    phoneLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Phone *'>;
    phonePlaceholder: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Enter phone number'>;
    submitLabel: Schema.Attribute.String & Schema.Attribute.DefaultTo<'Submit'>;
  };
}

export interface SharedPageHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_page_heroes';
  info: {
    description: 'Standard subpage hero with background and overlay imagery';
    displayName: 'Page Hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    headingTag: Schema.Attribute.Enumeration<
      ['default', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
    > &
      Schema.Attribute.DefaultTo<'default'>;
    overlayImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedPropertyCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_property_cards';
  info: {
    description: 'Optional card override \u2014 published entries from Collection Types \u2192 Property appear automatically on Home Page by city';
    displayName: 'Property Card';
  };
  attributes: {
    city: Schema.Attribute.String & Schema.Attribute.Required;
    ctaLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Explore Stay'>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    slugId: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'SEO metadata for pages and entries';
    displayName: 'SEO';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    keywords: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images'>;
    page_schema: Schema.Attribute.JSON;
    siteName: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'MIROS Hospitality'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'contact.channel-item': ContactChannelItem;
      'contact.form-field': ContactFormField;
      'contact.tab-panel': ContactTabPanel;
      'home.experience-card': HomeExperienceCard;
      'home.offer-highlight-card': HomeOfferHighlightCard;
      'home.press-ticker-item': HomePressTickerItem;
      'home.reel-card': HomeReelCard;
      'home.service-card': HomeServiceCard;
      'home.stay-pillar': HomeStayPillar;
      'home.testimonial-item': HomeTestimonialItem;
      'miros-circle.card-visual': MirosCircleCardVisual;
      'miros-circle.destination-card': MirosCircleDestinationCard;
      'miros-circle.highlight-item': MirosCircleHighlightItem;
      'miros-circle.join-way': MirosCircleJoinWay;
      'miros-circle.step-item': MirosCircleStepItem;
      'miros-circle.tier-benefit-row': MirosCircleTierBenefitRow;
      'miros-circle.tier-item': MirosCircleTierItem;
      'navigation.cookie-popup': NavigationCookiePopup;
      'navigation.footer-column': NavigationFooterColumn;
      'navigation.footer-link': NavigationFooterLink;
      'navigation.nav-item': NavigationNavItem;
      'navigation.nav-sub-link': NavigationNavSubLink;
      'offers.eligible-hotel': OffersEligibleHotel;
      'our-story.founder-item': OurStoryFounderItem;
      'our-story.promise-item': OurStoryPromiseItem;
      'property.experience-card': PropertyExperienceCard;
      'property.location-row': PropertyLocationRow;
      'property.more-experience-item': PropertyMoreExperienceItem;
      'property.room': PropertyRoom;
      'property.room-amenity': PropertyRoomAmenity;
      'property.section-tab': PropertySectionTab;
      'shared.booking-field': SharedBookingField;
      'shared.cta-banner': SharedCtaBanner;
      'shared.cta-link': SharedCtaLink;
      'shared.faq-item': SharedFaqItem;
      'shared.lead-modal': SharedLeadModal;
      'shared.page-hero': SharedPageHero;
      'shared.property-card': SharedPropertyCard;
      'shared.seo': SharedSeo;
    }
  }
}
