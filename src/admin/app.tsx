const SECTION_HEADERS: Record<string, Array<{ field: string; label: string }>> = {
  "api::home-page.home-page": [
    { field: "heroTitleLines", label: "01 · Hero Section" },
    { field: "bookingSubmitLabel", label: "02 · Booking Search Bar" },
    { field: "destinationsEyebrow", label: "03 · Our Destinations (Dynamic from Property)" },
    { field: "stayEyebrow", label: "04 · Stay Pillars" },
    { field: "servicesEyebrow", label: "05 · Services" },
    { field: "experiencesEyebrow", label: "06 · Experiences" },
    { field: "reelsEyebrow", label: "07 · Reels" },
    { field: "offersEyebrow", label: "08 · Exclusive Offers" },
  ],
  "api::property.property": [
    { field: "slug", label: "01 · Property Info & Publishing" },
    { field: "propertyName", label: "02 · Hero Section" },
    { field: "bookingSubmitLabel", label: "03 · Booking Search Bar" },
    { field: "introEyebrow", label: "04 · Property Intro / Overview" },
    { field: "roomsEyebrow", label: "05 · Rooms Section" },
    { field: "offersEyebrow", label: "06 · Offers Section" },
    { field: "experiencesEyebrow", label: "07 · Experiences Section" },
    { field: "galleryEyebrow", label: "08 · Gallery Section" },
    { field: "locationEyebrow", label: "09 · Location / How to Reach (Google Maps)" },
    { field: "destinationEyebrow", label: "10 · Destination Story" },
    { field: "faqEyebrow", label: "11 · FAQs Section" },
  ],
  "api::our-story-page.our-story-page": [
    { field: "originEyebrow", label: "01 · Origin Story" },
    { field: "promiseEyebrow", label: "02 · Our Promise" },
    { field: "foundersEyebrow", label: "03 · Founders" },
    { field: "islandsEyebrow", label: "04 · Islands & Destinations" },
    { field: "propertyIntroEyebrow", label: "05 · Property Intro Collage" },
    { field: "beginningEyebrow", label: "06 · Beginning Section" },
    { field: "breadcrumbLabel", label: "07 · Breadcrumb Settings" },
  ],
  "api::contact-us-page.contact-us-page": [
    { field: "formEyebrow", label: "01 · Contact Form Section" },
    { field: "sidebarEyebrow", label: "02 · Contact Sidebar & Office Details" },
    { field: "breadcrumbLabel", label: "03 · Breadcrumb Settings" },
  ],
  "api::press-media-page.press-media-page": [
    { field: "tabs", label: "01 · Press Feed & Search Controls" },
    { field: "contactCardEyebrow", label: "02 · Media Contact Card" },
    { field: "breadcrumbLabel", label: "03 · Breadcrumb Settings" },
  ],
  "api::journal-page.journal-page": [
    { field: "latestHeading", label: "01 · Latest & All Blogs Headings" },
    { field: "relatedHeading", label: "02 · Related Posts Section" },
    { field: "commentsHeading", label: "03 · Comments Section & Form" },
    { field: "breadcrumbLabel", label: "04 · Breadcrumb Settings" },
  ],
  "api::offers-page.offers-page": [
    { field: "featuredEyebrow", label: "01 · Featured Offers Section" },
    { field: "allOffersEyebrow", label: "02 · All Offers & Filters" },
    { field: "helpStripHeading", label: "03 · Help Strip Section" },
    { field: "breadcrumbLabel", label: "04 · Breadcrumb Settings" },
  ],
  "api::miros-circle-page.miros-circle-page": [
    { field: "heroTitle", label: "01 · Hero Section" },
    { field: "stickyCtaLabel", label: "02 · Sticky Nav & Intro" },
    { field: "benefitsEyebrow", label: "03 · Membership Benefits" },
    { field: "howToBookEyebrow", label: "04 · How to Book Section" },
    { field: "formEyebrow", label: "05 · Booking Enquiry Form" },
    { field: "destinationsEyebrow", label: "06 · Destinations Section" },
    { field: "faqEyebrow", label: "07 · FAQs Section" },
    { field: "finalEyebrow", label: "08 · Final CTA Banner" },
    { field: "joinEyebrow", label: "09 · Join Miros Circle Form" },
    { field: "breadcrumbLabel", label: "10 · Breadcrumb Settings" },
  ],
  "api::legal-page.legal-page": [
    { field: "slug", label: "01 · Legal Page Info" },
    { field: "title", label: "02 · Heading & Layout" },
    { field: "paragraphs", label: "03 · Legal Content (Rich Text)" },
    { field: "breadcrumbLabel", label: "04 · Breadcrumb Settings" },
  ],
};

function getCurrentUid(): string | null {
  const match = window.location.pathname.match(/\/content-manager\/(?:single-types|collection-types)\/(api::[^/]+)/);
  return match ? match[1] : null;
}

function injectSectionHeaders() {
  const uid = getCurrentUid();
  if (!uid) return;
  const sections = SECTION_HEADERS[uid];
  if (!sections) return;

  for (const { field, label } of sections) {
    const markerId = `miros-sec-${uid.replace(/[^a-z0-9]/gi, "-")}-${field}`;
    if (document.getElementById(markerId)) continue;

    const input =
      document.querySelector<HTMLElement>(`input[name="${field}"]`) ||
      document.querySelector<HTMLElement>(`textarea[name="${field}"]`) ||
      document.querySelector<HTMLElement>(`[name="${field}"]`) ||
      document.querySelector<HTMLElement>(`[id="${field}-label"]`);
    if (!input) continue;

    // Walk up to the direct child of the CSS Grid container
    let gridItem: HTMLElement | null = input;
    while (gridItem && gridItem.parentElement) {
      const display = window.getComputedStyle(gridItem.parentElement).display;
      if (display === "grid") break;
      gridItem = gridItem.parentElement;
    }
    if (!gridItem || !gridItem.parentElement) continue;

    const header = document.createElement("div");
    header.id = markerId;
    header.setAttribute("data-miros-section-header", "true");
    header.textContent = label;
    gridItem.parentElement.insertBefore(header, gridItem);
  }
}

function enhanceDynamicBookingOptions() {
  const textareas = document.querySelectorAll<HTMLTextAreaElement>(
    'textarea[name*="bookingFields"][name$=".options"]'
  );

  textareas.forEach((textarea) => {
    const match = textarea.name.match(/^(bookingFields\.\d+)\.options$/);
    if (!match) return;
    const prefix = match[1];
    const fieldIdName = `${prefix}.fieldId`;

    // Find the matching fieldId control inside the same accordion item
    const itemRoot =
      textarea.closest('[data-strapi-accordion]') ||
      textarea.closest('li') ||
      textarea.parentElement?.parentElement?.parentElement?.parentElement;

    const fieldIdEl =
      document.querySelector<HTMLElement>(`[name="${fieldIdName}"]`) ||
      itemRoot?.querySelector<HTMLElement>(`[id*="${prefix}"][id*="fieldId"]`);

    const fieldIdValue = (
      (fieldIdEl as HTMLInputElement | null)?.value ||
      fieldIdEl?.textContent ||
      ""
    )
      .trim()
      .toLowerCase();

    const isDynamicProperty = fieldIdValue === "property";
    const noticeId = `miros-dynamic-options-${prefix.replace(/[^a-z0-9]/gi, "-")}`;
    const existingNotice = document.getElementById(noticeId);

    if (isDynamicProperty) {
      textarea.style.display = "none";
      if (!existingNotice && textarea.parentElement) {
        const notice = document.createElement("div");
        notice.id = noticeId;
        notice.setAttribute("data-miros-dynamic-notice", "true");
        notice.textContent =
          "Options are dynamically fetched from the Property collection.";
        textarea.parentElement.insertBefore(notice, textarea);
      }
    } else {
      textarea.style.display = "";
      if (existingNotice) existingNotice.remove();
    }
  });
}

function hideFieldGridCell(el: HTMLElement) {
  let gridItem: HTMLElement | null = el;
  while (gridItem && gridItem.parentElement) {
    if (window.getComputedStyle(gridItem.parentElement).display === "grid") {
      break;
    }
    gridItem = gridItem.parentElement;
  }
  if (gridItem && gridItem.parentElement) {
    gridItem.style.display = "none";
  }
}

function autoFillHiddenSlugIds() {
  // Hide all .fieldId grid cells across every page (Home, Contact Us, Property, etc.)
  document
    .querySelectorAll<HTMLElement>('[name$=".fieldId"]')
    .forEach((el) => hideFieldGridCell(el));

  const slugInputs = document.querySelectorAll<HTMLInputElement>(
    'input[name$=".slugId"]'
  );
  slugInputs.forEach((slugInput) => {
    hideFieldGridCell(slugInput);
    if (slugInput.value.trim()) return;
    const prefix = slugInput.name.replace(/\.slugId$/, "");
    const sourceEl =
      document.querySelector<HTMLInputElement>(`input[name="${prefix}.title"]`) ||
      document.querySelector<HTMLInputElement>(`input[name="${prefix}.label"]`) ||
      document.querySelector<HTMLInputElement>(`input[name="${prefix}.author"]`) ||
      document.querySelector<HTMLInputElement>(`input[name="${prefix}.publication"]`) ||
      document.querySelector<HTMLInputElement>(`input[name="${prefix}.question"]`);

    const sourceVal = sourceEl?.value?.trim() || "";
    const slug = sourceVal
      ? sourceVal
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
      : `item-${Date.now().toString(36)}`;

    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    setter?.call(slugInput, slug);
    slugInput.dispatchEvent(new Event("input", { bubbles: true }));
    slugInput.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

export default {
  config: {
    locales: [],
  },
  bootstrap() {
    if (typeof document === "undefined") return;

    const styleId = "miros-admin-note-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        div:has(> input[name="destinationsHeading"]) + p,
        div:has(> input[name="destinationsHeading"]) ~ p,
        [id="destinationsHeading-hint"],
        [id*="destinationsHeading"][id$="hint"],
        p[id$="destinationsHeading-hint"] {
          font-size: 2rem !important;
          line-height: 1.4 !important;
          font-weight: 500 !important;
          color: #a5a5ba !important;
          margin-top: 8px !important;
        }

        [data-miros-section-header="true"] {
          grid-column: 1 / -1;
          margin-top: 20px;
          margin-bottom: 4px;
          padding: 10px 14px;
          border-left: 3px solid #7b79ff;
          border-bottom: 1px solid rgba(123, 121, 255, 0.25);
          background: rgba(123, 121, 255, 0.08);
          color: #c7d2fe;
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: 4px;
        }

        [data-miros-dynamic-notice="true"] {
          width: 100%;
          padding: 10px 14px;
          border-left: 3px solid #7b79ff;
          background: rgba(123, 121, 255, 0.08);
          color: #c7d2fe;
          font-size: 1.3rem;
          line-height: 1.4;
          border-radius: 4px;
        }

        aside[aria-labelledby="additional-information"],
        main aside {
          position: sticky !important;
          top: 24px !important;
          align-self: start !important;
          height: fit-content !important;
        }
      `;
      document.head.appendChild(style);
    }

    let scheduled = false;
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        injectSectionHeaders();
        enhanceDynamicBookingOptions();
        autoFillHiddenSlugIds();
      });
    };

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    schedule();
  },
};
