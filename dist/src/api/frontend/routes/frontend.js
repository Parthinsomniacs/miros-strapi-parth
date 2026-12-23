"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: "GET",
            path: "/frontend/site",
            handler: "frontend.getSite",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/home",
            handler: "frontend.getHome",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/our-story",
            handler: "frontend.getOurStory",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/contact-us",
            handler: "frontend.getContactUs",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/press-media",
            handler: "frontend.getPressMedia",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/legal/:slug",
            handler: "frontend.getLegal",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/journal",
            handler: "frontend.getJournal",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/properties",
            handler: "frontend.getProperties",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/properties/:slug",
            handler: "frontend.getPropertyBySlug",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/offers",
            handler: "frontend.getOffers",
            config: { auth: false },
        },
        {
            method: "GET",
            path: "/frontend/miros-circle",
            handler: "frontend.getMirosCircle",
            config: { auth: false },
        },
        {
            method: "POST",
            path: "/frontend/contact-inquiries",
            handler: "frontend.createContactInquiry",
            config: { auth: false },
        },
        {
            method: "POST",
            path: "/frontend/miros-circle-enquiries",
            handler: "frontend.createMirosCircleEnquiry",
            config: { auth: false },
        },
        {
            method: "POST",
            path: "/frontend/booking-inquiries",
            handler: "frontend.createBookingInquiry",
            config: { auth: false },
        },
        {
            method: "POST",
            path: "/frontend/blog-comments",
            handler: "frontend.createBlogComment",
            config: { auth: false },
        },
    ],
};
