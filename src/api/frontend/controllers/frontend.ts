import type { Core } from "@strapi/strapi";

declare const strapi: Core.Strapi;

function resolveBaseUrl(ctx: any): string {
  if (process.env.PUBLIC_URL) {
    return process.env.PUBLIC_URL.replace(/\/$/, "");
  }
  const host = ctx?.request?.header?.host;
  const protocol = ctx?.request?.protocol || "http";
  if (host) {
    return `${protocol}://${host}`;
  }
  return "http://127.0.0.1:1337";
}

export default {
  async getSite(ctx: any) {
    const data = await strapi.service("api::frontend.frontend").getSiteContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Site settings not configured");
    ctx.body = data;
  },

  async getHome(ctx: any) {
    const data = await strapi.service("api::frontend.frontend").getHomeContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Home page not configured");
    ctx.body = data;
  },

  async getOurStory(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getOurStoryContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Our Story page not configured");
    ctx.body = data;
  },

  async getContactUs(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getContactUsContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Contact Us page not configured");
    ctx.body = data;
  },

  async getPressMedia(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getPressMediaContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Press & Media page not configured");
    ctx.body = data;
  },

  async getLegal(ctx: any) {
    const { slug } = ctx.params;
    const data = await strapi
      .service("api::frontend.frontend")
      .getLegalPageContent(slug, resolveBaseUrl(ctx));
    if (!data) return ctx.notFound(`Legal page '${slug}' not found`);
    ctx.body = data;
  },

  async getJournal(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getJournalContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Journal page not configured");
    ctx.body = data;
  },

  async getProperties(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getAllProperties(resolveBaseUrl(ctx));
    ctx.body = data;
  },

  async getPropertyBySlug(ctx: any) {
    const { slug } = ctx.params;
    const data = await strapi
      .service("api::frontend.frontend")
      .getPropertyBySlug(slug, resolveBaseUrl(ctx));
    if (!data) return ctx.notFound(`Property '${slug}' not found`);
    ctx.body = data;
  },

  async getOffers(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getOffersContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Offers page not configured");
    ctx.body = data;
  },

  async getMirosCircle(ctx: any) {
    const data = await strapi
      .service("api::frontend.frontend")
      .getMirosCircleContent(resolveBaseUrl(ctx));
    if (!data) return ctx.notFound("Miros Circle page not configured");
    ctx.body = data;
  },

  async createContactInquiry(ctx: any) {
    const body = ctx.request.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !subject || !message) {
      return ctx.badRequest("name, email, subject, and message are required.");
    }

    const created = await strapi.documents("api::contact-inquiry.contact-inquiry").create({
      data: {
        name,
        email,
        subject,
        phone,
        message,
        inquiryStatus: "new",
        utm_source: String(body.utm_source || "").trim(),
        utm_medium: String(body.utm_medium || "").trim(),
        utm_campaign: String(body.utm_campaign || "").trim(),
        utm_term: String(body.utm_term || "").trim(),
        utm_content: String(body.utm_content || "").trim(),
      } as any,
    });

    ctx.status = 201;
    ctx.body = { ok: true, id: created.documentId };
  },

  async createMirosCircleEnquiry(ctx: any) {
    const body = ctx.request.body || {};
    const enquiryType = body.enquiryType === "membership_callback" ? "membership_callback" : "stay";
    const fullName = String(body.fullName || "").trim();
    const mobile = String(body.mobile || "").trim();
    const email = String(body.email || "").trim();
    const project = String(body.project || "").trim();
    const destination = String(body.destination || "").trim();

    if (!fullName || !mobile) {
      return ctx.badRequest("fullName and mobile are required.");
    }
    if (enquiryType === "stay" && (!project || !destination)) {
      return ctx.badRequest("project and destination are required for stay enquiries.");
    }

    const created = await strapi
      .documents("api::miros-circle-enquiry.miros-circle-enquiry")
      .create({
        data: {
          enquiryType,
          fullName,
          mobile,
          ...(email ? { email } : {}),
          project,
          destination,
          checkIn: String(body.checkIn || "").trim(),
          checkOut: String(body.checkOut || "").trim(),
          guests: String(body.guests || "").trim(),
          circleCode: String(body.circleCode || "").trim(),
          tierInterest: String(body.tierInterest || "").trim(),
          enquiryStatus: "new",
          utm_source: String(body.utm_source || "").trim(),
          utm_medium: String(body.utm_medium || "").trim(),
          utm_campaign: String(body.utm_campaign || "").trim(),
          utm_term: String(body.utm_term || "").trim(),
          utm_content: String(body.utm_content || "").trim(),
        } as any,
      });

    ctx.status = 201;
    ctx.body = { ok: true, id: created.documentId };
  },

  async createBookingInquiry(ctx: any) {
    const body = ctx.request.body || {};
    const property = String(body.property || "").trim();
    const name = String(body.name || "").trim();
    const mobile = String(body.mobile || "").trim();

    if (!property || !name || !mobile) {
      return ctx.badRequest("property, name, and mobile are required.");
    }

    const created = await strapi.documents("api::booking-inquiry.booking-inquiry" as any).create({
      data: {
        source: String(body.source || "property-booking-search").trim(),
        property,
        room: String(body.room || "").trim(),
        name,
        mobile,
        checkIn: String(body.checkIn || "").trim(),
        checkOut: String(body.checkOut || "").trim(),
        guests: String(body.guests || "").trim(),
        inquiryStatus: "new",
        utm_source: String(body.utm_source || "").trim(),
        utm_medium: String(body.utm_medium || "").trim(),
        utm_campaign: String(body.utm_campaign || "").trim(),
        utm_term: String(body.utm_term || "").trim(),
        utm_content: String(body.utm_content || "").trim(),
      } as any,
    });

    ctx.status = 201;
    ctx.body = { ok: true, id: created.documentId };
  },

  async createBlogComment(ctx: any) {
    const body = ctx.request.body || {};
    const slug = String(body.slug || "").trim();
    const author = String(body.author || body.name || "").trim();
    const email = String(body.email || "").trim();
    const text = String(body.text || body.comment || "").trim();

    if (!slug || !author || !text) {
      return ctx.badRequest("slug, author, and text are required.");
    }

    const post = await strapi.documents("api::blog-post.blog-post").findFirst({
      filters: { slug },
    });

    if (!post) {
      return ctx.notFound(`Blog post '${slug}' not found`);
    }

    const created = await strapi.documents("api::blog-comment.blog-comment").create({
      data: {
        author,
        email: email || undefined,
        text,
        isApproved: true,
        blogPost: post.documentId,
      },
    });

    const avatar = await strapi
      .service("api::frontend.frontend")
      .formatCommentAvatar(resolveBaseUrl(ctx));

    ctx.status = 201;
    ctx.body = {
      ok: true,
      comment: {
        id: created.documentId,
        author: created.author,
        avatar: {
          ...avatar,
          alt: `${created.author} portrait`,
        },
        text: created.text,
      },
    };
  },
};
