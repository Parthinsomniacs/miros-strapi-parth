"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function splitLines(value, preserveEmpty = false) {
    if (Array.isArray(value))
        return value.map(String);
    if (typeof value !== "string" || !value.length)
        return [];
    const lines = value.split(/\r?\n/);
    return preserveEmpty ? lines : lines.map((l) => l.trim()).filter(Boolean);
}
function splitLinesKeepTrailingSpace(value) {
    if (Array.isArray(value))
        return value.map(String);
    if (typeof value !== "string" || !value.length)
        return [];
    return value.split(/\r?\n/);
}
function splitParagraphs(value) {
    if (Array.isArray(value))
        return value.map(String);
    if (typeof value !== "string" || !value.trim())
        return [];
    return value
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean);
}
function splitCommaList(value) {
    if (Array.isArray(value))
        return value.map(String);
    if (typeof value !== "string" || !value.trim())
        return [];
    return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}
function formatMedia(media, baseUrl, fallback = {}) {
    var _a, _b, _c, _d, _e;
    if (!media || !media.url) {
        return {
            src: `${baseUrl}/uploads/placeholder.jpg`,
            alt: (_a = fallback.alt) !== null && _a !== void 0 ? _a : "",
            width: (_b = fallback.width) !== null && _b !== void 0 ? _b : 1200,
            height: (_c = fallback.height) !== null && _c !== void 0 ? _c : 800,
        };
    }
    const src = media.url.startsWith("http") ? media.url : `${baseUrl}${media.url}`;
    return {
        src,
        alt: (_e = (_d = media.alternativeText) !== null && _d !== void 0 ? _d : fallback.alt) !== null && _e !== void 0 ? _e : "",
        width: Number(media.width) || fallback.width || 1200,
        height: Number(media.height) || fallback.height || 800,
    };
}
function formatSeo(seo, baseUrl, fallbackSiteName = "MIROS Hospitality") {
    var _a;
    const ogMedia = seo === null || seo === void 0 ? void 0 : seo.ogImage;
    const ogImage = (ogMedia === null || ogMedia === void 0 ? void 0 : ogMedia.url)
        ? ogMedia.url.startsWith("http")
            ? ogMedia.url
            : `${baseUrl}${ogMedia.url}`
        : "";
    return {
        title: (seo === null || seo === void 0 ? void 0 : seo.title) || fallbackSiteName,
        description: (seo === null || seo === void 0 ? void 0 : seo.description) || "",
        siteName: (seo === null || seo === void 0 ? void 0 : seo.siteName) || fallbackSiteName,
        ogImage,
        keywords: splitCommaList(seo === null || seo === void 0 ? void 0 : seo.keywords),
        canonicalUrl: (seo === null || seo === void 0 ? void 0 : seo.canonicalUrl) || "",
        pageSchema: (_a = seo === null || seo === void 0 ? void 0 : seo.page_schema) !== null && _a !== void 0 ? _a : null,
    };
}
function formatBookingFields(fields = []) {
    return fields.map((f) => ({
        id: f.fieldId,
        label: f.label,
        placeholder: f.placeholder,
        ...(f.defaultValue ? { defaultValue: f.defaultValue } : {}),
        ...(f.options ? { options: splitCommaList(f.options) } : {}),
        ...(typeof f.showChevron === "boolean" ? { showChevron: f.showChevron } : {}),
    }));
}
function formatPropertyCard(card, baseUrl) {
    return {
        id: card.slugId,
        city: card.city,
        title: card.title,
        description: card.description,
        href: card.href,
        ctaLabel: card.ctaLabel || "Explore Stay",
        image: formatMedia(card.image, baseUrl, { alt: card.title, width: 1376, height: 768 }),
    };
}
function formatOfferHighlightCard(card, baseUrl) {
    return {
        id: card.slugId,
        tag: card.tag,
        title: card.title,
        description: card.description,
        ctaLabel: card.ctaLabel || "View offer",
        href: card.href,
        ...(card.inclusionsLine ? { inclusionsLine: card.inclusionsLine } : {}),
        ...(card.termsLine ? { termsLine: card.termsLine } : {}),
        image: formatMedia(card.image, baseUrl, { alt: card.title, width: 1376, height: 768 }),
    };
}
function formatCtaBanner(banner, baseUrl) {
    return {
        ...((banner === null || banner === void 0 ? void 0 : banner.eyebrow) ? { eyebrow: banner.eyebrow } : {}),
        headingTag: (banner === null || banner === void 0 ? void 0 : banner.headingTag) || "h2",
        headingLines: splitLinesKeepTrailingSpace(banner === null || banner === void 0 ? void 0 : banner.headingLines),
        ctaLabel: (banner === null || banner === void 0 ? void 0 : banner.ctaLabel) || "Book a Stay",
        ctaHref: (banner === null || banner === void 0 ? void 0 : banner.ctaHref) || "/#booking-search",
        ...((banner === null || banner === void 0 ? void 0 : banner.secondaryCtaLabel) ? { secondaryCtaLabel: banner.secondaryCtaLabel } : {}),
        ...((banner === null || banner === void 0 ? void 0 : banner.secondaryCtaHref) ? { secondaryCtaHref: banner.secondaryCtaHref } : {}),
        backgroundImage: formatMedia(banner === null || banner === void 0 ? void 0 : banner.backgroundImage, baseUrl, {
            alt: "MIROS Hospitality",
            width: 1584,
            height: 672,
        }),
    };
}
function formatPageHero(hero, baseUrl) {
    return {
        headingTag: (hero === null || hero === void 0 ? void 0 : hero.headingTag) || "h1",
        title: (hero === null || hero === void 0 ? void 0 : hero.title) || "",
        backgroundImage: formatMedia(hero === null || hero === void 0 ? void 0 : hero.backgroundImage, baseUrl, {
            alt: (hero === null || hero === void 0 ? void 0 : hero.title) || "MIROS Hospitality",
            width: 1920,
            height: 550,
        }),
        overlayImage: formatMedia(hero === null || hero === void 0 ? void 0 : hero.overlayImage, baseUrl, {
            alt: "",
            width: 1920,
            height: 550,
        }),
    };
}
function formatOfferDetailed(offer, baseUrl) {
    return {
        id: offer.slugId,
        categoryTab: offer.categoryTab,
        eyebrow: offer.eyebrow,
        title: offer.title,
        summary: offer.summary,
        validityLine: offer.validityLine || "",
        hotelsSummary: offer.hotelsSummary || "",
        bookBy: offer.bookBy || "",
        stayDates: offer.stayDates || "",
        stayTill: offer.stayTill || "",
        minimumStay: offer.minimumStay || "",
        blackoutDates: offer.blackoutDates || "",
        promoCode: offer.promoCode || "",
        inclusions: splitLines(offer.inclusions),
        eligibleHotels: (offer.eligibleHotels || []).map((h) => ({
            name: h.name,
            location: h.location,
        })),
        terms: splitLines(offer.terms),
        image: formatMedia(offer.image, baseUrl, { alt: offer.title, width: 1264, height: 848 }),
    };
}
function formatBlogPost(post, baseUrl, defaultAvatar) {
    var _a;
    const approvedComments = (post.comments || [])
        .filter((c) => c.isApproved !== false)
        .map((c) => ({
        id: c.documentId || String(c.id),
        author: c.author,
        avatar: formatMedia(c.avatar || defaultAvatar, baseUrl, {
            alt: `${c.author} portrait`,
            width: 1024,
            height: 1024,
        }),
        text: c.text,
    }));
    return {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        tag: post.tag,
        categories: splitCommaList(post.categories),
        author: post.author,
        date: post.date,
        publishedAt: post.publishedAtDate,
        popularityScore: Number(post.popularityScore || 0),
        ctaLabel: post.ctaLabel || "Read Story",
        image: formatMedia(post.image, baseUrl, { alt: post.title, width: 1200, height: 896 }),
        introParagraphs: splitParagraphs(post.introParagraphs),
        sectionHeading: post.sectionHeading || "",
        sectionImage: formatMedia(post.sectionImage, baseUrl, {
            alt: post.sectionHeading || post.title,
            width: 1200,
            height: 896,
        }),
        closingParagraphs: splitParagraphs(post.closingParagraphs),
        comments: approvedComments,
        breadcrumbs: [
            { label: "Home", href: "/" },
            { label: "Journal", href: "/journal" },
            { label: ((_a = post.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || post.title, href: `/journal/${post.slug}` },
        ],
    };
}
function formatProperty(prop, baseUrl) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    return {
        slug: prop.slug,
        seo: formatSeo(prop.seo, baseUrl),
        breadcrumbs: [
            { label: "Home", href: "/" },
            { label: ((_a = prop.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || prop.propertyName, href: `/properties/${prop.slug}` },
        ],
        hero: {
            headingTag: prop.heroHeadingTag || "h1",
            propertyName: prop.propertyName,
            locationLabel: prop.locationLabel,
            primaryImage: formatMedia(prop.primaryImage, baseUrl, {
                alt: prop.propertyName,
                width: 4096,
                height: 2731,
            }),
            overlayImage: formatMedia(prop.overlayImage, baseUrl, {
                alt: prop.propertyName,
                width: 1376,
                height: 768,
            }),
        },
        bookingBar: {
            fields: formatBookingFields(prop.bookingFields),
            submitLabel: prop.bookingSubmitLabel || "Search",
            showCta: prop.showBookingCta !== false,
        },
        sectionTabs: (prop.sectionTabs || []).map((t) => ({
            id: t.tabId,
            label: t.label,
        })),
        intro: {
            eyebrow: prop.introEyebrow || "",
            headingTag: prop.introHeadingTag || "h2",
            heading: prop.introHeading || "",
            description: prop.introDescription || "",
            desktopImage: formatMedia(prop.introDesktopImage, baseUrl, {
                alt: prop.propertyName,
                width: 4096,
                height: 2731,
            }),
            mobileImage: formatMedia(prop.introMobileImage, baseUrl, {
                alt: prop.propertyName,
                width: 1152,
                height: 928,
            }),
        },
        roomsSection: {
            eyebrow: prop.roomsEyebrow || "",
            headingTag: prop.roomsHeadingTag || "h2",
            heading: prop.roomsHeading || "",
            rooms: (prop.rooms || []).map((r) => ({
                id: r.slugId,
                name: r.name,
                detailsSummary: r.detailsSummary,
                specifications: r.specifications,
                price: r.price,
                priceSuffix: r.priceSuffix,
                modalRateUnit: r.modalRateUnit,
                modalCtaLabel: r.modalCtaLabel || "Continue booking",
                showModalCta: r.showModalCta !== false,
                modalCtaUrl: r.modalCtaUrl || "",
                ctaLabel: r.ctaLabel || "Book Room",
                description: r.description,
                image: formatMedia(r.image, baseUrl, { alt: r.name, width: 1152, height: 928 }),
                galleryImages: (r.galleryImages || []).map((img) => formatMedia(img, baseUrl, { alt: r.name, width: 1152, height: 928 })),
                amenities: (r.amenities || []).map((a) => ({
                    icon: a.icon,
                    label: a.label,
                })),
            })),
        },
        offersSection: {
            eyebrow: prop.offersEyebrow || "",
            headingTag: prop.offersHeadingTag || "h2",
            headingLines: splitLines(prop.offersHeadingLines),
            description: prop.offersDescription || "",
            ctaLabel: prop.offersCtaLabel || "View all offers",
            ctaHref: prop.offersCtaHref || "/offers",
            cards: (prop.offersCards || []).map((c) => formatOfferHighlightCard(c, baseUrl)),
        },
        experiencesSection: {
            eyebrow: prop.experiencesEyebrow || "",
            headingTag: prop.experiencesHeadingTag || "h2",
            heading: prop.experiencesHeading || "",
            mobileEyebrow: prop.experiencesMobileEyebrow || "",
            mobileHeading: prop.experiencesMobileHeading || "",
            cards: (prop.experiencesCards || []).map((c) => ({
                id: c.slugId,
                eyebrow: c.eyebrow,
                title: c.title,
                description: c.description,
                image: formatMedia(c.image, baseUrl, { alt: c.title, width: 1152, height: 928 }),
            })),
            ...(prop.moreExperiencesHeading ? { moreExperiencesHeading: prop.moreExperiencesHeading } : {}),
            ...(((_b = prop.moreExperiences) === null || _b === void 0 ? void 0 : _b.length)
                ? {
                    moreExperiences: prop.moreExperiences.map((m) => ({
                        title: m.title,
                        description: m.description,
                    })),
                }
                : {}),
            ...(prop.experiencesNote ? { experiencesNote: prop.experiencesNote } : {}),
        },
        gallerySection: {
            eyebrow: prop.galleryEyebrow || "",
            headingTag: prop.galleryHeadingTag || "h2",
            heading: prop.galleryHeading || "",
            ctaLabel: prop.galleryCtaLabel || "View gallery",
            images: {
                main: formatMedia(prop.galleryMainImage, baseUrl, { width: 1024, height: 1024 }),
                topLeft: formatMedia(prop.galleryTopLeftImage, baseUrl, { width: 1024, height: 1024 }),
                topRight: formatMedia(prop.galleryTopRightImage, baseUrl, { width: 1024, height: 1024 }),
                bottomWide: formatMedia(prop.galleryBottomWideImage, baseUrl, {
                    width: 1584,
                    height: 672,
                }),
            },
        },
        locationSection: {
            eyebrow: prop.locationEyebrow || "",
            headingTag: prop.locationHeadingTag || "h2",
            heading: prop.locationHeading || "",
            mapImage: formatMedia(prop.locationMapImage, baseUrl, { width: 1200, height: 896 }),
            latitude: (_c = prop.locationLatitude) !== null && _c !== void 0 ? _c : null,
            longitude: (_d = prop.locationLongitude) !== null && _d !== void 0 ? _d : null,
            markerLabel: prop.locationMarkerLabel || prop.propertyName,
            cityLabel: prop.locationCityLabel || "",
            parkLabel: prop.locationParkLabel || "",
            roadLabels: [prop.locationRoadLabel1 || "", prop.locationRoadLabel2 || ""],
            scaleLabel: prop.locationScaleLabel || "500 m",
            rows: (prop.locationRows || []).map((row) => ({
                category: row.category,
                details: splitLines(row.details),
            })),
        },
        destinationStory: {
            eyebrow: prop.destinationEyebrow || "",
            headingTag: prop.destinationHeadingTag || "h2",
            heading: prop.destinationHeading || "",
            description: prop.destinationDescription || "",
            connectedLabel: prop.destinationConnectedLabel || "",
            connectedPlaces: prop.destinationConnectedPlaces || "",
            image: formatMedia(prop.destinationImage, baseUrl, { width: 1398, height: 1844 }),
        },
        faqSection: {
            eyebrow: prop.faqEyebrow || "",
            headingTag: prop.faqHeadingTag || "h2",
            heading: prop.faqHeading || "",
            items: (prop.faqItems || []).map((f) => ({
                id: f.slugId || String(f.id),
                question: f.question,
                answer: f.answer,
            })),
        },
        ctaBanner: {
            eyebrow: ((_e = prop.ctaBanner) === null || _e === void 0 ? void 0 : _e.eyebrow) || "",
            headingTag: ((_f = prop.ctaBanner) === null || _f === void 0 ? void 0 : _f.headingTag) || "h2",
            heading: splitLines((_g = prop.ctaBanner) === null || _g === void 0 ? void 0 : _g.headingLines).join(" "),
            description: ((_h = prop.ctaBanner) === null || _h === void 0 ? void 0 : _h.description) || "",
            ctaLabel: ((_j = prop.ctaBanner) === null || _j === void 0 ? void 0 : _j.ctaLabel) || "Book a Stay",
            ctaHref: ((_k = prop.ctaBanner) === null || _k === void 0 ? void 0 : _k.ctaHref) || "#property-booking",
            backgroundImage: formatMedia((_l = prop.ctaBanner) === null || _l === void 0 ? void 0 : _l.backgroundImage, baseUrl, {
                width: 1584,
                height: 672,
            }),
        },
    };
}
exports.default = () => ({
    async getDefaultAvatarMedia() {
        return strapi.db.query("plugin::upload.file").findOne({
            where: { name: "comment-avatar-01.jpg" },
        });
    },
    async formatCommentAvatar(baseUrl) {
        const file = await this.getDefaultAvatarMedia();
        return formatMedia(file, baseUrl, {
            alt: "Guest portrait",
            width: 1024,
            height: 1024,
        });
    },
    async getSiteContent(baseUrl) {
        var _a, _b, _c, _d, _e, _f, _g;
        const doc = await strapi.documents("api::site-setting.site-setting").findFirst({
            populate: {
                headerLogo: true,
                headerNavItems: { populate: { dropdownItems: true } },
                headerCta: true,
                footerLogo: true,
                footerColumns: { populate: { links: true } },
                cookiePopup: true,
                seo: { populate: { ogImage: true } },
            },
        });
        if (!doc)
            return null;
        return {
            header: {
                logo: formatMedia(doc.headerLogo, baseUrl, {
                    alt: "MIROS Hospitality",
                    width: 168,
                    height: 44,
                }),
                navItems: (doc.headerNavItems || []).map((item) => {
                    var _a;
                    return ({
                        id: item.slugId,
                        label: item.label,
                        ...(item.href ? { href: item.href } : {}),
                        ...(item.dropdownTitle ? { dropdownTitle: item.dropdownTitle } : {}),
                        ...(((_a = item.dropdownItems) === null || _a === void 0 ? void 0 : _a.length)
                            ? {
                                dropdownItems: item.dropdownItems.map((sub) => ({
                                    label: sub.label,
                                    href: sub.href,
                                    ...(sub.description ? { description: sub.description } : {}),
                                    ...(sub.column ? { column: sub.column } : {}),
                                })),
                            }
                            : {}),
                    });
                }),
                cta: {
                    label: ((_a = doc.headerCta) === null || _a === void 0 ? void 0 : _a.label) || "Book a Stay",
                    href: ((_b = doc.headerCta) === null || _b === void 0 ? void 0 : _b.href) || "/#booking-search",
                    show: doc.showHeaderCta !== false,
                },
            },
            footer: {
                logo: formatMedia(doc.footerLogo, baseUrl, {
                    alt: "MIROS Hospitality",
                    width: 168,
                    height: 44,
                }),
                ...(doc.footerTagline ? { tagline: doc.footerTagline } : {}),
                columns: (doc.footerColumns || []).map((col) => ({
                    id: col.slugId,
                    title: col.title,
                    links: (col.links || []).map((link) => ({
                        label: link.label,
                        href: link.href,
                        ...(link.icon ? { icon: link.icon } : {}),
                    })),
                })),
                copyright: doc.copyright || "",
                poweredBy: doc.poweredBy || "",
            },
            cookiePopup: {
                title: ((_c = doc.cookiePopup) === null || _c === void 0 ? void 0 : _c.title) || "",
                description: ((_d = doc.cookiePopup) === null || _d === void 0 ? void 0 : _d.description) || "",
                denyLabel: ((_e = doc.cookiePopup) === null || _e === void 0 ? void 0 : _e.denyLabel) || "Deny",
                acceptLabel: ((_f = doc.cookiePopup) === null || _f === void 0 ? void 0 : _f.acceptLabel) || "Accept All",
                closeAriaLabel: ((_g = doc.cookiePopup) === null || _g === void 0 ? void 0 : _g.closeAriaLabel) || "Close cookie policy notice",
            },
            seo: formatSeo(doc.seo, baseUrl),
        };
    },
    async getHomeContent(baseUrl) {
        const doc = await strapi.documents("api::home-page.home-page").findFirst({
            populate: {
                seo: { populate: { ogImage: true } },
                heroBackgroundImage: true,
                heroOverlayImage: true,
                bookingFields: true,
                destinationsProperties: { populate: { image: true } },
                stayCircleVector: true,
                stayPillars: { populate: { image: true } },
                servicesCards: { populate: { image: true } },
                experiencesCards: { populate: { image: true } },
                reelsCards: { populate: { image: true } },
                offersCards: { populate: { image: true } },
                testimonials: true,
                pressTickerItems: { populate: { image: true } },
                ctaBanner: { populate: { backgroundImage: true } },
            },
        });
        if (!doc)
            return null;
        const allProperties = await strapi.documents("api::property.property").findMany({
            filters: { publishStatus: { $ne: "draft" } },
            sort: { sortOrder: "asc" },
            fields: ["slug", "propertyName", "city", "locationLabel", "introDescription"],
            populate: { primaryImage: true },
        });
        const propertiesByDestination = {};
        const propertySlugMap = {};
        for (const prop of allProperties) {
            const city = typeof prop.city === "string" ? prop.city.trim() : "";
            const name = typeof prop.propertyName === "string" ? prop.propertyName.trim() : "";
            const slug = typeof prop.slug === "string" ? prop.slug.trim() : "";
            if (name && slug && !propertySlugMap[name]) {
                propertySlugMap[name] = slug;
            }
            if (!city || !name)
                continue;
            if (!propertiesByDestination[city]) {
                propertiesByDestination[city] = [];
            }
            if (!propertiesByDestination[city].includes(name)) {
                propertiesByDestination[city].push(name);
            }
        }
        const bookingFields = formatBookingFields(doc.bookingFields).map((field) => {
            if (field.id === "destination") {
                const merged = [...(field.options || [])];
                for (const city of Object.keys(propertiesByDestination)) {
                    if (!merged.includes(city))
                        merged.push(city);
                }
                return { ...field, options: merged };
            }
            if (field.id === "property") {
                const merged = [...(field.options || [])];
                for (const list of Object.values(propertiesByDestination)) {
                    for (const name of list) {
                        if (!merged.includes(name))
                            merged.push(name);
                    }
                }
                return { ...field, options: merged };
            }
            return field;
        });
        return {
            seo: formatSeo(doc.seo, baseUrl),
            hero: {
                headingTag: doc.heroHeadingTag || "h1",
                titleLines: splitLines(doc.heroTitleLines),
                isPlaceholderTitle: Boolean(doc.heroIsPlaceholderTitle),
                backgroundImage: formatMedia(doc.heroBackgroundImage, baseUrl, {
                    width: 1376,
                    height: 768,
                }),
                overlayImage: formatMedia(doc.heroOverlayImage, baseUrl, {
                    width: 4096,
                    height: 2731,
                }),
                bookingSearch: {
                    fields: bookingFields,
                    propertiesByDestination,
                    propertySlugMap,
                    submitLabel: doc.bookingSubmitLabel || "Search",
                    showCta: doc.showBookingCta !== false,
                },
            },
            destinations: {
                eyebrow: doc.destinationsEyebrow || "",
                headingTag: doc.destinationsHeadingTag || "h2",
                heading: doc.destinationsHeading || "",
                tabs: (() => {
                    const baseTabs = splitCommaList(doc.destinationsTabs);
                    const lower = new Set(baseTabs.map((t) => t.toLowerCase()));
                    for (const prop of allProperties) {
                        const c = typeof prop.city === "string" ? prop.city.trim() : "";
                        if (c && !lower.has(c.toLowerCase())) {
                            baseTabs.push(c);
                            lower.add(c.toLowerCase());
                        }
                    }
                    return baseTabs;
                })(),
                properties: (() => {
                    const manualCards = (doc.destinationsProperties || []).map((p) => formatPropertyCard(p, baseUrl));
                    const existingHrefs = new Set(manualCards.map((c) => c.href));
                    for (const prop of allProperties) {
                        const href = `/properties/${prop.slug}`;
                        if (!existingHrefs.has(href)) {
                            manualCards.push({
                                id: prop.slug,
                                city: prop.city || prop.locationLabel || "",
                                title: prop.propertyName || "",
                                description: prop.introDescription || "",
                                image: formatMedia(prop.primaryImage, baseUrl, {
                                    alt: prop.propertyName || "",
                                    width: 900,
                                    height: 675,
                                }),
                                href,
                            });
                            existingHrefs.add(href);
                        }
                    }
                    return manualCards;
                })(),
            },
            stayPillars: {
                eyebrow: doc.stayEyebrow || "",
                headingTag: doc.stayHeadingTag || "h2",
                headingLines: splitLines(doc.stayHeadingLines),
                lead: doc.stayLead || "",
                circleVector: formatMedia(doc.stayCircleVector, baseUrl, {
                    alt: "",
                    width: 629,
                    height: 600,
                }),
                pillars: (doc.stayPillars || []).map((p) => ({
                    id: p.slugId,
                    title: p.title,
                    description: p.description,
                    image: formatMedia(p.image, baseUrl, { alt: p.title, width: 1376, height: 768 }),
                })),
            },
            services: {
                eyebrow: doc.servicesEyebrow || "",
                headingTag: doc.servicesHeadingTag || "h2",
                heading: doc.servicesHeading || "",
                cards: (doc.servicesCards || []).map((c) => ({
                    id: c.slugId,
                    numeral: c.numeral,
                    title: c.title,
                    image: formatMedia(c.image, baseUrl, { alt: c.title, width: 896, height: 1200 }),
                })),
            },
            experiences: {
                eyebrow: doc.experiencesEyebrow || "",
                headingTag: doc.experiencesHeadingTag || "h2",
                heading: doc.experiencesHeading || "",
                ctaLabel: doc.experiencesCtaLabel || "",
                ctaHref: doc.experiencesCtaHref || "#reels",
                cards: (doc.experiencesCards || []).map((c) => ({
                    id: c.cardId,
                    tag: c.tag,
                    titleLines: splitLines(c.titleLines),
                    ...(c.description ? { description: c.description } : {}),
                    href: c.href,
                    image: formatMedia(c.image, baseUrl, { alt: c.tag, width: 1024, height: 1024 }),
                })),
            },
            reels: {
                eyebrow: doc.reelsEyebrow || "",
                headingTag: doc.reelsHeadingTag || "h2",
                heading: doc.reelsHeading || "",
                cards: (doc.reelsCards || []).map((r) => ({
                    id: r.slugId,
                    title: r.title,
                    viewsLabel: r.viewsLabel,
                    href: r.href,
                    image: formatMedia(r.image, baseUrl, { alt: r.title, width: 928, height: 1152 }),
                })),
            },
            offers: {
                eyebrow: doc.offersEyebrow || "",
                headingTag: doc.offersHeadingTag || "h2",
                headingLines: splitLines(doc.offersHeadingLines),
                description: doc.offersDescription || "",
                cards: (doc.offersCards || []).map((c) => formatOfferHighlightCard(c, baseUrl)),
            },
            testimonials: {
                items: (doc.testimonials || []).map((t) => ({
                    id: t.slugId,
                    quote: t.quote,
                    author: t.author,
                    location: t.location,
                })),
            },
            pressTicker: {
                items: (doc.pressTickerItems || []).map((item) => ({
                    id: item.slugId,
                    excerpt: item.excerpt,
                    publication: item.publication,
                    logoStyle: item.logoStyle,
                    href: item.href,
                    image: formatMedia(item.image, baseUrl, {
                        alt: item.publication,
                        width: 1024,
                        height: 1024,
                    }),
                })),
            },
            ctaBanner: formatCtaBanner(doc.ctaBanner, baseUrl),
        };
    },
    async getOurStoryContent(baseUrl) {
        var _a;
        const doc = await strapi.documents("api::our-story-page.our-story-page").findFirst({
            populate: {
                seo: { populate: { ogImage: true } },
                hero: { populate: { backgroundImage: true, overlayImage: true } },
                originImage: true,
                promiseItems: { populate: { openImage: true, closedImage: true } },
                founders: { populate: { portrait: true } },
                islandsCards: { populate: { image: true } },
                propertyIntroCollageDesktop: true,
                propertyIntroCollageMobile: true,
                ctaBanner: { populate: { backgroundImage: true } },
            },
        });
        if (!doc)
            return null;
        return {
            seo: formatSeo(doc.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = doc.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Our Story", href: "/our-story" },
            ],
            hero: formatPageHero(doc.hero, baseUrl),
            ...(doc.beginningEyebrow || doc.beginningDescription
                ? {
                    beginning: {
                        eyebrow: doc.beginningEyebrow || "",
                        headingTag: doc.beginningHeadingTag || "h2",
                        headingLines: splitLines(doc.beginningHeadingLines),
                        description: doc.beginningDescription || "",
                    },
                }
                : {}),
            originStory: {
                eyebrow: doc.originEyebrow || "",
                headingTag: doc.originHeadingTag || "h2",
                headline: doc.originHeadline || "",
                statement: doc.originStatement || "",
                body: doc.originBody || "",
                image: formatMedia(doc.originImage, baseUrl, { width: 1376, height: 768 }),
            },
            promise: {
                eyebrow: doc.promiseEyebrow || "",
                headingTag: doc.promiseHeadingTag || "h2",
                headingLines: splitLines(doc.promiseHeadingLines),
                mobileHeading: doc.promiseMobileHeading || "",
                ...(doc.promiseSubtitle ? { subtitle: doc.promiseSubtitle } : {}),
                ...(doc.promiseClosingLine ? { closingLine: doc.promiseClosingLine } : {}),
                items: (doc.promiseItems || []).map((p) => ({
                    id: p.slugId,
                    numeral: p.numeral,
                    title: p.title,
                    openImage: formatMedia(p.openImage, baseUrl, { width: 1584, height: 672 }),
                    closedImage: formatMedia(p.closedImage, baseUrl, { width: 1024, height: 1024 }),
                })),
            },
            founders: {
                eyebrow: doc.foundersEyebrow || "",
                headingTag: doc.foundersHeadingTag || "h2",
                heading: doc.foundersHeading || "",
                founders: (doc.founders || []).map((f) => ({
                    id: f.slugId,
                    name: f.name,
                    bio: f.bio,
                    quote: f.quote,
                    portrait: formatMedia(f.portrait, baseUrl, { alt: f.name, width: 1600, height: 1265 }),
                    layout: f.layout,
                })),
            },
            islands: {
                eyebrow: doc.islandsEyebrow || "",
                headingTag: doc.islandsHeadingTag || "h2",
                heading: doc.islandsHeading || "",
                cards: (doc.islandsCards || []).map((c) => formatPropertyCard(c, baseUrl)),
            },
            propertyIntro: {
                eyebrow: doc.propertyIntroEyebrow || "",
                headingTag: doc.propertyIntroHeadingTag || "h2",
                headingLines: splitLines(doc.propertyIntroHeadingLines),
                mobileHeading: doc.propertyIntroMobileHeading || "",
                description: doc.propertyIntroDescription || "",
                collageDesktop: formatMedia(doc.propertyIntroCollageDesktop, baseUrl, {
                    width: 4096,
                    height: 2731,
                }),
                collageMobile: formatMedia(doc.propertyIntroCollageMobile, baseUrl, {
                    width: 1152,
                    height: 928,
                }),
            },
            ctaBanner: formatCtaBanner(doc.ctaBanner, baseUrl),
        };
    },
    async getContactUsContent(baseUrl) {
        var _a;
        const doc = await strapi.documents("api::contact-us-page.contact-us-page").findFirst({
            populate: {
                seo: { populate: { ogImage: true } },
                hero: { populate: { backgroundImage: true, overlayImage: true } },
                formFields: true,
                sidebarTabs: { populate: { channels: true } },
            },
        });
        if (!doc)
            return null;
        return {
            seo: formatSeo(doc.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = doc.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Contact Us", href: "/contact-us" },
            ],
            hero: formatPageHero(doc.hero, baseUrl),
            form: {
                eyebrow: doc.formEyebrow || "",
                headingTag: doc.formHeadingTag || "h2",
                heading: doc.formHeading || "",
                fields: (doc.formFields || []).map((f) => ({
                    id: f.fieldId,
                    type: f.type,
                    label: f.label,
                    placeholder: f.placeholder,
                    required: Boolean(f.required),
                })),
                submitLabel: doc.formSubmitLabel || "Send Message",
                resetLabel: doc.formResetLabel || "Clear",
                successTitle: doc.formSuccessTitle || "",
                successMessage: doc.formSuccessMessage || "",
            },
            sidebar: {
                eyebrow: doc.sidebarEyebrow || "",
                headingTag: doc.sidebarHeadingTag || "h2",
                heading: doc.sidebarHeading || "",
                office: {
                    title: doc.officeTitle || "",
                    addressLines: splitLines(doc.officeAddressLines),
                },
                tabs: (doc.sidebarTabs || []).map((tab) => ({
                    id: tab.tabId,
                    label: tab.label,
                    channels: (tab.channels || []).map((ch) => ({
                        id: ch.slugId,
                        type: ch.type,
                        title: ch.title,
                        value: ch.value,
                        href: ch.href,
                    })),
                })),
            },
        };
    },
    async getPressMediaContent(baseUrl) {
        var _a;
        const [page, articles] = await Promise.all([
            strapi.documents("api::press-media-page.press-media-page").findFirst({
                populate: {
                    seo: { populate: { ogImage: true } },
                    hero: { populate: { backgroundImage: true, overlayImage: true } },
                    ctaBanner: { populate: { backgroundImage: true } },
                },
            }),
            strapi.documents("api::press-article.press-article").findMany({
                sort: { sortOrder: "asc" },
                populate: { image: true },
            }),
        ]);
        if (!page)
            return null;
        return {
            seo: formatSeo(page.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = page.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Press & Media", href: "/press-media" },
            ],
            hero: formatPageHero(page.hero, baseUrl),
            tabs: splitCommaList(page.tabs),
            searchPlaceholderDesktop: page.searchPlaceholderDesktop || "Search",
            searchPlaceholderMobile: page.searchPlaceholderMobile || "Search by title",
            articles: articles.map((a) => ({
                id: a.slugId,
                category: a.category,
                publication: a.publication,
                date: a.date,
                title: a.title,
                excerpt: a.excerpt,
                fullStory: splitParagraphs(a.fullStory),
                ctaLabel: a.ctaLabel || "Read Story",
                image: formatMedia(a.image, baseUrl, { alt: a.title, width: 1024, height: 575 }),
            })),
            contactCard: {
                eyebrow: page.contactCardEyebrow || "",
                headingTag: page.contactCardHeadingTag || "h2",
                heading: page.contactCardHeading || "",
                phoneLabel: page.contactCardPhoneLabel || "",
                phoneHref: page.contactCardPhoneHref || "",
                email: page.contactCardEmail || "",
                emailHref: page.contactCardEmailHref || "",
            },
            ctaBanner: formatCtaBanner(page.ctaBanner, baseUrl),
        };
    },
    async getLegalPageContent(slug, baseUrl) {
        var _a;
        const doc = await strapi.documents("api::legal-page.legal-page").findFirst({
            filters: { slug: slug },
            populate: {
                seo: { populate: { ogImage: true } },
            },
        });
        if (!doc)
            return null;
        return {
            slug: doc.slug,
            seo: formatSeo(doc.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = doc.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || doc.title, href: `/${doc.slug}` },
            ],
            headingTag: doc.headingTag || "h1",
            title: doc.title,
            paragraphs: splitParagraphs(doc.paragraphs),
            desktopCopyMaxWidth: doc.desktopCopyMaxWidth || "narrow",
        };
    },
    async getJournalContent(baseUrl) {
        var _a;
        const [page, posts, defaultAvatar] = await Promise.all([
            strapi.documents("api::journal-page.journal-page").findFirst({
                populate: {
                    seo: { populate: { ogImage: true } },
                    hero: { populate: { backgroundImage: true, overlayImage: true } },
                    ctaBanner: { populate: { backgroundImage: true } },
                },
            }),
            strapi.documents("api::blog-post.blog-post").findMany({
                sort: { sortOrder: "asc" },
                populate: {
                    image: true,
                    sectionImage: true,
                    comments: {
                        populate: { avatar: true },
                    },
                },
            }),
            this.getDefaultAvatarMedia(),
        ]);
        if (!page)
            return null;
        const formattedPosts = posts.map((p) => formatBlogPost(p, baseUrl, defaultAvatar));
        const featured = formattedPosts.find((_, idx) => posts[idx].placement === "featured") || formattedPosts[0];
        const listing = formattedPosts.filter((_, idx) => posts[idx].placement === "listing");
        const related = formattedPosts.filter((_, idx) => posts[idx].placement === "related");
        return {
            seo: formatSeo(page.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = page.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Journal", href: "/journal" },
            ],
            hero: formatPageHero(page.hero, baseUrl),
            latestHeading: page.latestHeading || "Latest release",
            latestHeadingTag: page.latestHeadingTag || "h2",
            allHeading: page.allHeading || "All blogs",
            allHeadingTag: page.allHeadingTag || "h2",
            sortLabel: page.sortLabel || "Sort",
            sortOptions: splitCommaList(page.sortOptions),
            loadMoreLabel: page.loadMoreLabel || "Load More",
            featuredPost: featured,
            posts: listing,
            relatedHeading: page.relatedHeading || "Read more",
            relatedHeadingTag: page.relatedHeadingTag || "h2",
            relatedPosts: related,
            commentsHeading: page.commentsHeading || "Top comments",
            commentsHeadingTag: page.commentsHeadingTag || "h2",
            commentForm: {
                heading: page.commentFormHeading || "Leave a comment",
                namePlaceholder: page.commentFormNamePlaceholder || "Enter Name",
                emailPlaceholder: page.commentFormEmailPlaceholder || "Enter Email",
                commentPlaceholder: page.commentFormCommentPlaceholder || "Comment",
                submitLabel: page.commentFormSubmitLabel || "Submit",
                resetLabel: page.commentFormResetLabel || "Clear",
                successMessage: page.commentFormSuccessMessage || "Thank you for sharing your thoughts.",
            },
            ctaBanner: formatCtaBanner(page.ctaBanner, baseUrl),
        };
    },
    async getAllProperties(baseUrl) {
        const props = await strapi.documents("api::property.property").findMany({
            filters: { publishStatus: { $ne: "draft" } },
            sort: { sortOrder: "asc" },
            populate: {
                seo: { populate: { ogImage: true } },
                primaryImage: true,
                overlayImage: true,
                bookingFields: true,
                sectionTabs: true,
                introDesktopImage: true,
                introMobileImage: true,
                rooms: {
                    populate: {
                        image: true,
                        galleryImages: true,
                        amenities: true,
                    },
                },
                offersCards: { populate: { image: true } },
                experiencesCards: { populate: { image: true } },
                moreExperiences: true,
                galleryMainImage: true,
                galleryTopLeftImage: true,
                galleryTopRightImage: true,
                galleryBottomWideImage: true,
                locationMapImage: true,
                locationRows: true,
                destinationImage: true,
                faqItems: true,
                ctaBanner: { populate: { backgroundImage: true } },
            },
        });
        return props.map((prop) => formatProperty(prop, baseUrl));
    },
    async getPropertyBySlug(slug, baseUrl) {
        const prop = await strapi.documents("api::property.property").findFirst({
            filters: { slug, publishStatus: { $ne: "draft" } },
            populate: {
                seo: { populate: { ogImage: true } },
                primaryImage: true,
                overlayImage: true,
                bookingFields: true,
                sectionTabs: true,
                introDesktopImage: true,
                introMobileImage: true,
                rooms: {
                    populate: {
                        image: true,
                        galleryImages: true,
                        amenities: true,
                    },
                },
                offersCards: { populate: { image: true } },
                experiencesCards: { populate: { image: true } },
                moreExperiences: true,
                galleryMainImage: true,
                galleryTopLeftImage: true,
                galleryTopRightImage: true,
                galleryBottomWideImage: true,
                locationMapImage: true,
                locationRows: true,
                destinationImage: true,
                faqItems: true,
                ctaBanner: { populate: { backgroundImage: true } },
            },
        });
        if (!prop)
            return null;
        return formatProperty(prop, baseUrl);
    },
    async getOffersContent(baseUrl) {
        var _a, _b, _c, _d, _e;
        const [page, offers] = await Promise.all([
            strapi.documents("api::offers-page.offers-page").findFirst({
                populate: {
                    seo: { populate: { ogImage: true } },
                    hero: { populate: { backgroundImage: true, overlayImage: true } },
                },
            }),
            strapi.documents("api::offer.offer").findMany({
                sort: { sortOrder: "asc" },
                populate: {
                    image: true,
                    eligibleHotels: true,
                },
            }),
        ]);
        if (!page)
            return null;
        const formattedOffers = offers.map((o) => formatOfferDetailed(o, baseUrl));
        const featuredItems = formattedOffers.filter((_, idx) => offers[idx].isFeatured);
        return {
            seo: formatSeo(page.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = page.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Offers", href: "/offers" },
            ],
            hero: {
                title: ((_b = page.hero) === null || _b === void 0 ? void 0 : _b.title) || "Offers",
                subtitle: ((_c = page.hero) === null || _c === void 0 ? void 0 : _c.subtitle) || "",
                backgroundImage: formatMedia((_d = page.hero) === null || _d === void 0 ? void 0 : _d.backgroundImage, baseUrl, {
                    width: 1584,
                    height: 672,
                }),
                overlayImage: formatMedia((_e = page.hero) === null || _e === void 0 ? void 0 : _e.overlayImage, baseUrl, { width: 736, height: 412 }),
            },
            featured: {
                eyebrow: page.featuredEyebrow || "Featured",
                headingTag: page.featuredHeadingTag || "h2",
                heading: page.featuredHeading || "",
                items: featuredItems,
            },
            allOffers: {
                eyebrow: page.allOffersEyebrow || "All offers",
                headingTag: page.allOffersHeadingTag || "h2",
                heading: page.allOffersHeading || "",
                tabs: splitCommaList(page.allOffersTabs),
                hotelFilterLabel: page.hotelFilterLabel || "Hotel",
                allHotelsOption: page.allHotelsOption || "All hotels",
                loadMoreLabel: page.loadMoreLabel || "Load more",
                items: formattedOffers,
            },
            helpStrip: {
                headingTag: page.helpStripHeadingTag || "h3",
                heading: page.helpStripHeading || "",
                description: page.helpStripDescription || "",
                phoneLabel: page.helpStripPhoneLabel || "",
                phoneHref: page.helpStripPhoneHref || "",
                emailLabel: page.helpStripEmailLabel || "",
                emailHref: page.helpStripEmailHref || "",
            },
        };
    },
    async getMirosCircleContent(baseUrl) {
        var _a;
        const doc = await strapi.documents("api::miros-circle-page.miros-circle-page").findFirst({
            populate: {
                seo: { populate: { ogImage: true } },
                heroDesktopImage: true,
                heroMobileImage: true,
                heroCards: true,
                stickyTabs: true,
                introHighlights: true,
                introCoBrandLogo: true,
                introFounderImage: true,
                benefitsTiers: {
                    populate: {
                        cardVisual: true,
                        rows: true,
                    },
                },
                joinWays: true,
                howToBookSteps: true,
                destinationsItems: { populate: { image: true } },
                faqItems: true,
                finalBackgroundImage: true,
            },
        });
        if (!doc)
            return null;
        return {
            seo: formatSeo(doc.seo, baseUrl),
            breadcrumbs: [
                { label: "Home", href: "/" },
                { label: ((_a = doc.breadcrumbLabel) === null || _a === void 0 ? void 0 : _a.trim()) || "Miros Circle", href: "/miros-circle" },
            ],
            hero: {
                headingTag: doc.heroHeadingTag || "h1",
                title: doc.heroTitle || "MIROS Circle",
                subtitle: doc.heroSubtitle || "",
                desktopImage: formatMedia(doc.heroDesktopImage, baseUrl, { width: 1536, height: 864 }),
                mobileImage: formatMedia(doc.heroMobileImage, baseUrl, { width: 864, height: 1536 }),
                cards: (doc.heroCards || []).map((c) => ({
                    id: c.tierId,
                    tierLabel: c.tierLabel,
                    memberNoLabel: c.memberNoLabel,
                    cardNumber: c.cardNumber,
                })),
            },
            stickyNav: {
                tabs: (doc.stickyTabs || []).map((t) => ({
                    id: t.tabId,
                    label: t.label,
                })),
                ctaLabel: doc.stickyCtaLabel || "Enquire",
            },
            introduction: {
                eyebrow: doc.introEyebrow || "",
                headingTag: doc.introHeadingTag || "h2",
                heading: doc.introHeading || "",
                description: doc.introDescription || "",
                highlights: (doc.introHighlights || []).map((h) => ({
                    number: h.number,
                    title: h.title,
                    description: h.description,
                })),
                coBrandLabel: doc.introCoBrandLabel || "",
                coBrandLogo: formatMedia(doc.introCoBrandLogo, baseUrl, { width: 584, height: 292 }),
                founderQuote: doc.introFounderQuote || "",
                founderName: doc.introFounderName || "",
                founderRole: doc.introFounderRole || "",
                founderImage: formatMedia(doc.introFounderImage, baseUrl, { width: 400, height: 400 }),
            },
            benefits: {
                eyebrow: doc.benefitsEyebrow || "",
                headingTag: doc.benefitsHeadingTag || "h2",
                heading: doc.benefitsHeading || "",
                description: doc.benefitsDescription || "",
                tiers: (doc.benefitsTiers || []).map((tier) => {
                    var _a, _b, _c, _d;
                    return ({
                        id: tier.tierId,
                        name: tier.name,
                        ...(tier.featuredBadge ? { featuredBadge: tier.featuredBadge } : {}),
                        cardVisual: {
                            id: ((_a = tier.cardVisual) === null || _a === void 0 ? void 0 : _a.tierId) || tier.tierId,
                            tierLabel: ((_b = tier.cardVisual) === null || _b === void 0 ? void 0 : _b.tierLabel) || "",
                            memberNoLabel: ((_c = tier.cardVisual) === null || _c === void 0 ? void 0 : _c.memberNoLabel) || "",
                            cardNumber: ((_d = tier.cardVisual) === null || _d === void 0 ? void 0 : _d.cardNumber) || "",
                        },
                        rows: (tier.rows || []).map((r) => ({
                            icon: r.icon,
                            label: r.label,
                            value: r.value,
                        })),
                        ctaLabel: tier.ctaLabel || "",
                    });
                }),
                footnote: doc.benefitsFootnote || "",
            },
            ...(doc.joinEyebrow || doc.joinHeading
                ? {
                    join: {
                        eyebrow: doc.joinEyebrow || "",
                        headingTag: doc.joinHeadingTag || "h2",
                        heading: doc.joinHeading || "",
                        description: doc.joinDescription || "",
                        ways: (doc.joinWays || []).map((w) => ({
                            title: w.title,
                            description: w.description,
                        })),
                        formHeading: doc.joinFormHeading || "Request a Callback",
                        fullNamePlaceholder: doc.joinFullNamePlaceholder || "Full Name *",
                        mobilePlaceholder: doc.joinMobilePlaceholder || "Mobile Number *",
                        emailPlaceholder: doc.joinEmailPlaceholder || "Email Address *",
                        tierPlaceholder: doc.joinTierPlaceholder || "Membership of Interest",
                        tierOptions: splitCommaList(doc.joinTierOptions),
                        consentLabel: doc.joinConsentLabel ||
                            "I agree to be contacted by Miros Hotels & Resorts about Miros Circle.",
                        submitLabel: doc.joinSubmitLabel || "Request a Callback",
                        successMessage: doc.joinSuccessMessage || "Thank you! Our Miros Circle team will be in touch shortly.",
                        callPrompt: doc.joinCallPrompt || "",
                        callHref: doc.joinCallHref || "",
                    },
                }
                : {}),
            howToBook: {
                eyebrow: doc.howToBookEyebrow || "",
                headingTag: doc.howToBookHeadingTag || "h2",
                heading: doc.howToBookHeading || "",
                steps: (doc.howToBookSteps || []).map((s) => ({
                    number: s.number,
                    title: s.title,
                    description: s.description,
                })),
                form: {
                    eyebrow: doc.formEyebrow || "",
                    heading: doc.formHeading || "",
                    description: doc.formDescription || "",
                    fullNamePlaceholder: doc.formFullNamePlaceholder || "",
                    mobilePlaceholder: doc.formMobilePlaceholder || "",
                    projectPlaceholder: doc.formProjectPlaceholder || "",
                    destinationPlaceholder: doc.formDestinationPlaceholder || "",
                    destinationOptions: splitCommaList(doc.formDestinationOptions),
                    checkInPlaceholder: doc.formCheckInPlaceholder || "",
                    checkOutPlaceholder: doc.formCheckOutPlaceholder || "",
                    guestsPlaceholder: doc.formGuestsPlaceholder || "",
                    guestsOptions: splitCommaList(doc.formGuestsOptions),
                    codePlaceholder: doc.formCodePlaceholder || "",
                    submitLabel: doc.formSubmitLabel || "",
                    resetLabel: doc.formResetLabel || "",
                    disclaimer: doc.formDisclaimer || "",
                    successMessage: doc.formSuccessMessage || "",
                },
            },
            destinations: {
                eyebrow: doc.destinationsEyebrow || "",
                headingTag: doc.destinationsHeadingTag || "h2",
                heading: doc.destinationsHeading || "",
                description: doc.destinationsDescription || "",
                ...(doc.destinationsOpeningSoon ? { openingSoon: doc.destinationsOpeningSoon } : {}),
                items: (doc.destinationsItems || []).map((item) => ({
                    id: item.slugId,
                    title: item.title,
                    description: item.description,
                    ctaLabel: item.ctaLabel,
                    href: item.href,
                    image: formatMedia(item.image, baseUrl, { width: 1024, height: 768 }),
                })),
            },
            faq: {
                eyebrow: doc.faqEyebrow || "",
                headingTag: doc.faqHeadingTag || "h2",
                heading: doc.faqHeading || "",
                items: (doc.faqItems || []).map((f) => ({
                    id: f.slugId || String(f.id),
                    question: f.question,
                    answer: f.answer,
                })),
            },
            finalInvitation: {
                eyebrow: doc.finalEyebrow || "",
                headingTag: doc.finalHeadingTag || "h2",
                heading: doc.finalHeading || "",
                ctaLabel: doc.finalCtaLabel || "Enquire",
                backgroundImage: formatMedia(doc.finalBackgroundImage, baseUrl, {
                    width: 1024,
                    height: 768,
                }),
            },
        };
    },
});
