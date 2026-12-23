"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const STATIC_ROUTES = {
    'api::home-page.home-page': '/',
    'api::our-story-page.our-story-page': '/our-story',
    'api::offers-page.offers-page': '/offers',
    'api::offer.offer': '/offers',
    'api::journal-page.journal-page': '/journal',
    'api::miros-circle-page.miros-circle-page': '/miros-circle',
    'api::contact-us-page.contact-us-page': '/contact-us',
    'api::press-media-page.press-media-page': '/press-media',
    'api::press-article.press-article': '/press-media',
};
async function getPreviewPathname(uid, { documentId, locale }) {
    if (STATIC_ROUTES[uid]) {
        return STATIC_ROUTES[uid];
    }
    if (uid === 'api::blog-post.blog-post') {
        const doc = await strapi.documents(uid).findOne({
            documentId,
            locale,
            fields: ['slug'],
        });
        return (doc === null || doc === void 0 ? void 0 : doc.slug) ? `/journal/${doc.slug}` : '/journal';
    }
    if (uid === 'api::property.property') {
        const doc = await strapi.documents(uid).findOne({
            documentId,
            locale,
            fields: ['slug'],
        });
        return (doc === null || doc === void 0 ? void 0 : doc.slug) ? `/properties/${doc.slug}` : '/properties';
    }
    if (uid === 'api::legal-page.legal-page') {
        const doc = await strapi.documents(uid).findOne({
            documentId,
            locale,
            fields: ['slug'],
        });
        return (doc === null || doc === void 0 ? void 0 : doc.slug) ? `/${doc.slug}` : null;
    }
    return null;
}
exports.default = ({ env }) => {
    const clientUrl = env('CLIENT_URL', 'http://localhost:3000');
    return {
        auth: {
            secret: env('ADMIN_JWT_SECRET'),
        },
        apiToken: {
            salt: env('API_TOKEN_SALT'),
        },
        transfer: {
            token: {
                salt: env('TRANSFER_TOKEN_SALT'),
            },
        },
        secrets: {
            encryptionKey: env('ENCRYPTION_KEY'),
        },
        flags: {
            nps: env.bool('FLAG_NPS', true),
            promoteEE: env.bool('FLAG_PROMOTE_EE', true),
        },
        preview: {
            enabled: true,
            config: {
                allowedOrigins: [clientUrl, 'http://localhost:3000', 'http://127.0.0.1:3000'],
                async handler(uid, { documentId, locale, status }) {
                    const pathname = await getPreviewPathname(uid, { documentId, locale });
                    if (!pathname) {
                        return undefined;
                    }
                    const urlSearchParams = new URLSearchParams({
                        url: pathname,
                        status,
                    });
                    return `${clientUrl}/api/preview?${urlSearchParams.toString()}`;
                },
            },
        },
    };
};
