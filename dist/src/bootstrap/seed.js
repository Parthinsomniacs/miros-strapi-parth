"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedMirosContent = void 0;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const SEED_ASSETS_DIR = node_path_1.default.resolve(process.cwd(), "seed-assets");
function getMimeType(filePath) {
    const ext = node_path_1.default.extname(filePath).toLowerCase();
    if (ext === ".jpg" || ext === ".jpeg")
        return "image/jpeg";
    if (ext === ".png")
        return "image/png";
    if (ext === ".svg")
        return "image/svg+xml";
    if (ext === ".webp")
        return "image/webp";
    return "application/octet-stream";
}
function createMediaHelper(strapi) {
    const cache = new Map();
    return async function ensureMedia(assetRelPath, alt = "") {
        const normalizedRel = assetRelPath.replace(/^\/?assets\//, "");
        const cacheKey = `${normalizedRel}::${alt}`;
        if (cache.has(cacheKey)) {
            return cache.get(cacheKey);
        }
        const fullPath = node_path_1.default.join(SEED_ASSETS_DIR, normalizedRel);
        if (!node_fs_1.default.existsSync(fullPath)) {
            strapi.log.warn(`[seed] Asset not found: ${fullPath}`);
            return undefined;
        }
        const fileName = node_path_1.default.basename(normalizedRel);
        const seedTag = `seed:${normalizedRel}`;
        const existing = await strapi.db.query("plugin::upload.file").findOne({
            where: { caption: seedTag },
        });
        if (existing) {
            if (alt && !existing.alternativeText) {
                await strapi.db.query("plugin::upload.file").update({
                    where: { id: existing.id },
                    data: { alternativeText: alt },
                });
            }
            cache.set(cacheKey, existing.id);
            return existing.id;
        }
        const stat = node_fs_1.default.statSync(fullPath);
        const [uploaded] = await strapi.plugin("upload").service("upload").upload({
            data: {
                fileInfo: {
                    name: fileName,
                    alternativeText: alt || fileName,
                    caption: seedTag,
                },
            },
            files: {
                filepath: fullPath,
                originalFilename: fileName,
                mimetype: getMimeType(fullPath),
                size: stat.size,
            },
        });
        cache.set(cacheKey, uploaded.id);
        return uploaded.id;
    };
}
async function ensurePublicPermissions(strapi) {
    const publicRole = await strapi.db.query("plugin::users-permissions.role").findOne({
        where: { type: "public" },
    });
    if (!publicRole)
        return;
    const actions = [
        "api::site-setting.site-setting.find",
        "api::home-page.home-page.find",
        "api::our-story-page.our-story-page.find",
        "api::contact-us-page.contact-us-page.find",
        "api::press-media-page.press-media-page.find",
        "api::journal-page.journal-page.find",
        "api::offers-page.offers-page.find",
        "api::miros-circle-page.miros-circle-page.find",
        "api::property.property.find",
        "api::property.property.findOne",
        "api::offer.offer.find",
        "api::offer.offer.findOne",
        "api::blog-post.blog-post.find",
        "api::blog-post.blog-post.findOne",
        "api::blog-comment.blog-comment.find",
        "api::blog-comment.blog-comment.findOne",
        "api::blog-comment.blog-comment.create",
        "api::press-article.press-article.find",
        "api::press-article.press-article.findOne",
        "api::legal-page.legal-page.find",
        "api::legal-page.legal-page.findOne",
        "api::contact-inquiry.contact-inquiry.create",
        "api::miros-circle-enquiry.miros-circle-enquiry.create",
    ];
    const existing = await strapi.db.query("plugin::users-permissions.permission").findMany({
        where: { role: publicRole.id },
    });
    const existingSet = new Set(existing.map((p) => p.action));
    for (const action of actions) {
        if (!existingSet.has(action)) {
            await strapi.db.query("plugin::users-permissions.permission").create({
                data: {
                    action,
                    role: publicRole.id,
                },
            });
        }
    }
}
async function upsertSingleType(strapi, uid, data, force) {
    const existing = await strapi.documents(uid).findFirst();
    if (!existing) {
        await strapi.documents(uid).create({ data });
        strapi.log.info(`[seed] Created ${uid}`);
    }
    else if (force) {
        await strapi.documents(uid).update({ documentId: existing.documentId, data });
        strapi.log.info(`[seed] Updated ${uid}`);
    }
}
async function seedMirosContent(strapi) {
    await ensurePublicPermissions(strapi);
    const force = process.env.RESEED_MIROS === "true";
    const ensureMedia = createMediaHelper(strapi);
    // 1. Site Settings (Footer & Header Navigation)
    const logoId = await ensureMedia("brand/miros-logo-mask.png", "MIROS Hotels & Resorts");
    const heroOgId = await ensureMedia("hero/hero-overlay.jpg", "MIROS Hotels & Resorts");
    await upsertSingleType(strapi, "api::site-setting.site-setting", {
        headerLogo: logoId,
        headerNavItems: [
            {
                slugId: "destinations",
                label: "Destinations",
                dropdownTitle: "OUR DESTINATIONS",
                dropdownItems: [
                    { label: "Goa", href: "/properties/miros-goa", description: "MIROS Goa — Old Goa", column: "a" },
                    { label: "Anjarle", href: "/properties/miros-anjarle", description: "MIROS Anjarle — Dapoli, Konkan Coast", column: "a" },
                    { label: "Neral", href: "/properties/miros-neral", description: "MIROS Neral — Matheran Foothills", column: "a" },
                    { label: "Mumbai", href: "/properties/mumbai-bandra", description: "MIROS Mumbai — Bandra", column: "b" },
                    { label: "Bengaluru", href: "/properties/bengaluru-indiranagar", description: "MIROS Bengaluru — Indiranagar", column: "b" },
                    { label: "Delhi", href: "/properties/delhi-hauz-khas", description: "MIROS Delhi", column: "b" },
                ],
            },
            { slugId: "experiences", label: "Experiences", href: "/#experiences" },
            { slugId: "offers", label: "Offers", href: "/offers" },
            { slugId: "our-story", label: "Our Story", href: "/our-story" },
            {
                slugId: "more",
                label: "More",
                dropdownTitle: "MORE",
                dropdownItems: [
                    {
                        label: "Miros Club",
                        href: "/miros-circle",
                        description: "More stays. More privileges. Year after year.",
                    },
                ],
            },
        ],
        headerCta: { label: "Book a Stay", href: "/#booking-search" },
        footerLogo: logoId,
        footerTagline: "The Spirit of Discovery",
        footerColumns: [
            {
                slugId: "destinations",
                title: "Destinations",
                links: [
                    { label: "MIROS Goa", href: "/properties/miros-goa" },
                    { label: "MIROS Anjarle", href: "/properties/miros-anjarle" },
                    { label: "MIROS Neral", href: "/properties/miros-neral" },
                ],
            },
            {
                slugId: "explore",
                title: "Explore",
                links: [
                    { label: "Offers", href: "/offers" },
                    { label: "Our Story", href: "/our-story" },
                    { label: "Miros Club", href: "/miros-circle" },
                    { label: "Partner with Us", href: "/contact-us" },
                ],
            },
            {
                slugId: "about",
                title: "About",
                links: [
                    { label: "Journal", href: "/journal" },
                    { label: "Press & Media", href: "/press-media" },
                ],
            },
            {
                slugId: "help",
                title: "Help",
                links: [
                    { label: "Contact Us", href: "/contact-us" },
                    { label: "FAQs", href: "/properties/miros-neral#faq" },
                    { label: "Pet Policy", href: "/properties/miros-anjarle#faq" },
                    { label: "Careers", href: "#footer" },
                ],
            },
            {
                slugId: "reservations",
                title: "Reservations",
                links: [
                    { label: "+91 72088 15975", href: "tel:+917208815975" },
                    { label: "reservations@miros.co", href: "mailto:reservations@miros.co" },
                ],
            },
            {
                slugId: "legal",
                title: "Legal",
                links: [
                    { label: "Privacy Policy", href: "/privacy-policy" },
                    { label: "Terms & Conditions", href: "/terms-and-conditions" },
                    { label: "Cancellation Policy", href: "/cancellation-policy" },
                    { label: "Cookie Policy", href: "/cookie-policy" },
                ],
            },
            {
                slugId: "follow",
                title: "Follow Us",
                links: [
                    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
                    { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
                ],
            },
        ],
        copyright: "© 2026 MIROS Hotels & Resorts. All rights reserved.",
        poweredBy: "The Spirit of Discovery",
        cookiePopup: {
            title: "Cookie Policy",
            description: "We use cookies and similar technologies to make our website work effectively, understand how visitors use it, and improve your experience.",
            denyLabel: "Deny",
            acceptLabel: "Accept All",
            closeAriaLabel: "Close cookie policy notice",
        },
        seo: {
            title: "MIROS Hotels & Resorts | Reignite Your Spirit of Discovery",
            description: "Thoughtful spaces, local soul and experiences across Old Goa, Anjarle, and Neral that let you know a place, and yourself, a little better.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: heroOgId,
            keywords: "MIROS Hotels & Resorts, MIROS Goa, MIROS Old Goa, MIROS Anjarle, MIROS Neral, luxury boutique resorts India",
        },
    }, force);
    // 2. Home Page (Homepage.docx)
    const heroBgId = await ensureMedia("hero/hero-courtyard.jpg", "MIROS courtyard lounge overlooking lush gardens");
    const heroOverlayId = await ensureMedia("hero/hero-overlay.jpg", "MIROS open-air timber pavilion with woven pendant lanterns and pool");
    const ctaBgId = await ensureMedia("cta/your-next-miros.jpg", "MIROS serene architectural retreat at dusk");
    await upsertSingleType(strapi, "api::home-page.home-page", {
        seo: {
            title: "MIROS Hotels & Resorts | Reignite Your Spirit of Discovery",
            description: "Thoughtful spaces, local soul and experiences across Old Goa, Anjarle, and Neral that let you know a place, and yourself, a little better.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: heroOverlayId,
            keywords: "MIROS Hotels & Resorts, MIROS Goa, MIROS Anjarle, MIROS Neral, boutique resorts India",
        },
        heroTitleLines: "Reignite Your Spirit\nof Discovery",
        heroIsPlaceholderTitle: false,
        heroBackgroundImage: heroBgId,
        heroOverlayImage: heroOverlayId,
        bookingFields: [
            {
                fieldId: "destination",
                label: "Destination / City",
                placeholder: "Select destination",
                defaultValue: "Goa",
                options: "Goa, Dapoli, Matheran",
                showChevron: true,
            },
            {
                fieldId: "property",
                label: "Property",
                placeholder: "Properties",
                options: "MIROS Goa · Old Goa, MIROS Anjarle · Dapoli, MIROS Neral · Matheran Foothills",
                showChevron: false,
            },
            { fieldId: "checkIn", label: "Check-in", placeholder: "Add date", showChevron: false },
            { fieldId: "checkOut", label: "Check-out", placeholder: "Add date", showChevron: false },
            {
                fieldId: "guests",
                label: "Guests",
                placeholder: "2 guests",
                defaultValue: "2 guests",
                options: "1 guest, 2 guests, 3 guests, 4 guests, 5+ guests",
                showChevron: true,
            },
        ],
        bookingSubmitLabel: "Search",
        destinationsEyebrow: "OUR DESTINATIONS",
        destinationsHeading: "Begin your journey here",
        destinationsTabs: "Featured, Goa, Dapoli, Matheran",
        destinationsProperties: [
            {
                slugId: "miros-goa",
                city: "Goa",
                title: "MIROS Goa · Old Goa",
                description: "A boutique retreat steps from Bom Jesus, with heritage walks, poolside breakfasts and Goa beyond its beaches.",
                href: "/properties/miros-goa",
                ctaLabel: "Explore the Stay",
                image: await ensureMedia("destinations/goa-assagao.jpg", "MIROS Goa Old Goa courtyard and tropical palms"),
            },
            {
                slugId: "miros-anjarle",
                city: "Dapoli",
                title: "MIROS Anjarle · Dapoli, Konkan Coast",
                description: "Amid coconut groves near Anjarle Beach, a hidden Konkan retreat of village trails, sunsets and slow pool days.",
                href: "/properties/miros-anjarle",
                ctaLabel: "Explore the Stay",
                image: await ensureMedia("our-story/island-anjarle.jpg", "MIROS Anjarle Dapoli Konkan coast retreat"),
            },
            {
                slugId: "miros-neral",
                city: "Matheran",
                title: "MIROS Neral · Matheran Foothills",
                description: "Garden cottages in the Sahyadri foothills, with starlit dinners and bonfire evenings, just two hours from Mumbai.",
                href: "/properties/miros-neral",
                ctaLabel: "Explore the Stay",
                image: await ensureMedia("our-story/island-neral.jpg", "MIROS Neral Matheran foothills retreat"),
            },
        ],
        stayEyebrow: "THE MIROS EXPERIENCE",
        stayHeadingLines: "Not just a stay.\nA discovery.",
        stayLead: "Thoughtful spaces, local soul and experiences that let you know a place, and yourself, a little better.",
        stayCircleVector: await ensureMedia("stay/stay-circle.svg", ""),
        stayPillars: [
            {
                slugId: "stay",
                title: "Stay",
                description: "Spaces that feel right, the moment you walk in.",
                image: await ensureMedia("stay/stay-photo.jpg", "MIROS warm reception lounge with botanical mural and brass tables"),
            },
            {
                slugId: "discover",
                title: "Discover",
                description: "Experiences inspired by the place you're in.",
                image: await ensureMedia("stay/discover-photo.png", "MIROS curated destination discovery amidst palm-fringed pools"),
            },
            {
                slugId: "connect",
                title: "Connect",
                description: "Time together, or time to yourself.",
                image: await ensureMedia("stay/connect-photo.png", "MIROS gathering and warm courtyard hospitality moments"),
            },
        ],
        servicesEyebrow: "THOUGHTFUL HOSPITALITY",
        servicesHeading: "The MIROS difference",
        servicesCards: [
            {
                slugId: "thoughtfully-veg",
                numeral: "01",
                title: "Thoughtfully Veg",
                image: await ensureMedia("services/01-pure-veg-cuisine.jpg", "Thoughtfully vegetarian cuisine served at MIROS"),
            },
            {
                slugId: "paws-welcome",
                numeral: "02",
                title: "Paws Welcome",
                image: await ensureMedia("services/02-pet-friendly.jpg", "Pet-friendly suites and outdoor lawns at MIROS"),
            },
            {
                slugId: "multi-generational",
                numeral: "03",
                title: "Multi-Generational",
                image: await ensureMedia("services/03-family-friendly.jpg", "Multi-generational family-friendly stays at MIROS"),
            },
            {
                slugId: "naturally-peaceful",
                numeral: "04",
                title: "Naturally Peaceful",
                image: await ensureMedia("services/04-peaceful-getaways.jpg", "Naturally peaceful garden getaway at MIROS"),
            },
            {
                slugId: "quietly-attentive",
                numeral: "05",
                title: "Quietly Attentive",
                image: await ensureMedia("services/05-personalised-hospitality.jpg", "Quietly attentive hospitality at MIROS"),
            },
            {
                slugId: "discreetly-private",
                numeral: "06",
                title: "Discreetly Private",
                image: await ensureMedia("services/06-pickup-and-drop.jpg", "Discreetly private retreats and bespoke transfers"),
            },
        ],
        experiencesEyebrow: "CURATED EXPERIENCES",
        experiencesHeading: "Make your stay yours.",
        experiencesCtaLabel: "Explore Experiences",
        experiencesCtaHref: "#reels",
        experiencesCards: [
            {
                cardId: "explore",
                tag: "EXPLORE",
                titleLines: "Uncover the place and its stories.",
                description: "Local landmarks, hidden corners and stories that show you the place beyond the guidebook.",
                href: "#destinations",
                image: await ensureMedia("experiences/explore.jpg", "Heritage walk and cultural exploration experience"),
            },
            {
                cardId: "indulge",
                tag: "INDULGE",
                titleLines: "Flavours worth slowing down for.",
                description: "Thoughtfully crafted menus, served in settings you'll remember.",
                href: "#offers",
                image: await ensureMedia("experiences/indulge.jpg", "Regional tasting dinner experience"),
            },
            {
                cardId: "unwind",
                tag: "WANDER",
                titleLines: "Go at your own pace.",
                description: "Trails, cycles and open landscapes, waiting to be explored.",
                href: "#offers",
                image: await ensureMedia("experiences/unwind.jpg", "Restorative trails and outdoor wellness"),
            },
            {
                cardId: "connect",
                tag: "GATHER",
                titleLines: "Evenings made for togetherness.",
                description: "Bonfires, shared tables and stories that stretch into the night.",
                href: "#cta-book",
                image: await ensureMedia("experiences/connect.jpg", "Bonfires and intimate evening gatherings at MIROS"),
            },
        ],
        reelsEyebrow: "REEL WORTHY",
        reelsHeading: "A glimpse of what awaits.",
        reelsCards: [
            {
                slugId: "reel-1",
                title: "Mornings at MIROS Old Goa",
                viewsLabel: "8M Views",
                href: "#reels",
                image: await ensureMedia("reels/reel-01.jpg", "MIROS Old Goa highlight reel"),
            },
            {
                slugId: "reel-2",
                title: "Konkan trails in Anjarle",
                viewsLabel: "6.4M Views",
                href: "#reels",
                image: await ensureMedia("reels/reel-02.jpg", "MIROS Anjarle highlight reel"),
            },
            {
                slugId: "reel-3",
                title: "Starlit nights in Neral",
                viewsLabel: "5.2M Views",
                href: "#reels",
                image: await ensureMedia("reels/reel-03.jpg", "MIROS Neral highlight reel"),
            },
            {
                slugId: "reel-4",
                title: "The MIROS Circle experience",
                viewsLabel: "4.1M Views",
                href: "#reels",
                image: await ensureMedia("reels/reel-04.jpg", "MIROS Circle highlight reel"),
            },
        ],
        offersEyebrow: "CURATED OFFERS",
        offersHeadingLines: "A Little Extra,\nOn Us",
        offersDescription: "Your next escape just got a little sweeter.",
        offersCards: [
            {
                slugId: "stay-3-pay-2",
                tag: "STAYS",
                title: "Stay 3, Pay 2",
                description: "Stay three nights and pay for just two. More time for heritage walks, slow breakfasts and poolside afternoons.",
                ctaLabel: "View offer",
                href: "/offers",
                image: await ensureMedia("offers/offer-long-weekend.jpg", "Stay 3, Pay 2 offer at MIROS"),
            },
            {
                slugId: "day-at-neral",
                tag: "DAY OUT",
                title: "A Day at Neral",
                description: "Trade the city for a day in the countryside. Long lunch, pool access and curated experiences across 120 acres.",
                ctaLabel: "View offer",
                href: "/offers",
                image: await ensureMedia("offers/offer-table-for-two.jpg", "A Day at Neral curated experience"),
            },
            {
                slugId: "slow-mornings",
                tag: "WELLNESS",
                title: "Slow Mornings",
                description: "Daily spa credit and late checkout when you stay midweek.",
                ctaLabel: "View offer",
                href: "/offers",
                image: await ensureMedia("offers/offer-slow-mornings.jpg", "Slow Mornings wellness offer at MIROS"),
            },
        ],
        testimonials: [
            {
                slugId: "testimonial-1",
                quote: "Thoughtful spaces, unhurried mornings, and a team that remembered how we take our morning coffee without ever being asked twice.",
                author: "Aarav & Meera Nair",
                location: "MIROS Goa · Old Goa",
            },
            {
                slugId: "testimonial-2",
                quote: "Two hours from Mumbai yet worlds away. Our dog had the run of the garden lawns while we lingered by the bonfire under clear stars.",
                author: "Ananya Iyer",
                location: "MIROS Neral · Matheran Foothills",
            },
            {
                slugId: "testimonial-3",
                quote: "Coconut groves, quiet village trails, and pure vegetarian Konkan flavours that made every meal memorable.",
                author: "Rohan Mehta",
                location: "MIROS Anjarle · Dapoli",
            },
        ],
        pressTickerItems: [
            {
                slugId: "bw-hotelier",
                excerpt: "Thoughtful luxury retreats shaped around local character across Old Goa, Neral, and Anjarle.",
                publication: "BW HOTELIER",
                logoStyle: "bw",
                href: "/press-media",
                image: await ensureMedia("press/press-01.jpg", "BW Hotelier feature on MIROS Hospitality"),
            },
            {
                slugId: "business-standard",
                excerpt: "MIROS reimagines boutique hospitality with pet-friendly sanctuaries and unhurried pacing.",
                publication: "Business Standard",
                logoStyle: "business-standard",
                href: "/press-media",
                image: await ensureMedia("press/press-02.jpg", "Business Standard feature on MIROS Hospitality"),
            },
            {
                slugId: "financial-express",
                excerpt: "From UNESCO heritage lanes in Old Goa to the Konkan coast of Anjarle.",
                publication: "FINANCIAL EXPRESS",
                logoStyle: "financial-express",
                href: "/press-media",
                image: await ensureMedia("press/press-03.jpg", "Financial Express feature on MIROS Hospitality"),
            },
            {
                slugId: "forbes-india",
                excerpt: "Small islands of wonder designed for curious, multi-generational travellers.",
                publication: "Forbes",
                logoStyle: "forbes",
                href: "/press-media",
                image: await ensureMedia("press/press-04.jpg", "Forbes India feature on MIROS Hospitality"),
            },
            {
                slugId: "hotelier-india",
                excerpt: "Warm, effortless hospitality rooted in emotion and curated with care.",
                publication: "hotelier india",
                logoStyle: "hotelier-india",
                href: "/press-media",
                image: await ensureMedia("press/press-05.jpg", "Hotelier India feature on MIROS Hospitality"),
            },
        ],
        ctaBanner: {
            headingLines: "Your island\nis waiting.",
            ctaLabel: "Find Your Miros",
            ctaHref: "#destinations",
            backgroundImage: ctaBgId,
        },
    }, force);
    // 3. Our Story Page (Our Story.docx)
    const ourStoryHeroBgId = await ensureMedia("our-story/hero-base.jpg", "MIROS sunset pavilion and surrounding valley");
    const ourStoryHeroOverlayId = await ensureMedia("our-story/hero-overlay.png", "Architectural silhouette overlay");
    const originBlobId = await ensureMedia("our-story/origin-blob.jpg", "MIROS warm reception lounge with botanical mural and greenery");
    await upsertSingleType(strapi, "api::our-story-page.our-story-page", {
        seo: {
            title: "Our Story",
            description: "Miracle + os: small islands of wonder made for the curious traveller by Abhinandan Lodha and Ranvir Bhandari.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: ourStoryHeroBgId,
            keywords: "MIROS Our Story, Abhinandan Lodha, Ranvir Bhandari, MIROS Old Goa, MIROS Neral, MIROS Anjarle",
        },
        hero: {
            title: "Our Story",
            backgroundImage: ourStoryHeroBgId,
            overlayImage: ourStoryHeroOverlayId,
        },
        beginningEyebrow: "THE BEGINNING",
        beginningHeadingLines: "Made for the\ncurious traveller.",
        beginningDescription: "A new kind of traveller was emerging: as happy in hiking boots as in handmade loafers, as much at home in a nature reserve as at a dinner party. They wanted to see more, do more and feel more wherever they went. Miros was created for them: a place where every stay is shaped around the moments they seek. In 2025, we opened our doors to our first property in Old Goa.",
        originEyebrow: "WHERE THE NAME COMES FROM",
        originHeadline: "Miracle + os",
        originStatement: "We imagined small islands of wonder in a world that had started to look the same everywhere.",
        originBody: "Miros joins \"miracle\" with \"os\", the Greek suffix for an island. Every Miros is meant to be just that: an island of wonder, shaped by the place it stands in, where no two stays are ever the same.",
        originImage: originBlobId,
        promiseEyebrow: "WHAT WE BELIEVE",
        promiseHeadingLines: "Luxury is a moment,\nnot a thing.",
        promiseMobileHeading: "Luxury is a moment, not a thing.",
        promiseSubtitle: "It was never about designer labels or marble lobbies. It was always the little things.",
        promiseClosingLine: "Safe. Respected. Effortlessly looked after.",
        promiseItems: [
            {
                slugId: "promise-01",
                numeral: "01",
                title: "The first sip of coffee as the sun comes up.",
                openImage: originBlobId,
                closedImage: originBlobId,
            },
            {
                slugId: "promise-02",
                numeral: "02",
                title: "A breakfast order remembered, without being asked twice.",
                openImage: await ensureMedia("our-story/promise-02-open.jpg", "MIROS chef preparing fresh artisanal breakfast"),
                closedImage: await ensureMedia("our-story/promise-02-closed.jpg", "Culinary detail at MIROS"),
            },
            {
                slugId: "promise-03",
                numeral: "03",
                title: "Your dog, greeted like a guest.",
                openImage: await ensureMedia("our-story/promise-03-open.jpg", "Relaxed evening dinner with family and pets at MIROS"),
                closedImage: await ensureMedia("our-story/promise-03-closed.jpg", "Evening courtyard table at MIROS"),
            },
            {
                slugId: "promise-04",
                numeral: "04",
                title: "A room made fresh while you were out.",
                openImage: await ensureMedia("our-story/promise-04-open.jpg", "Sunlit afternoon reading corner at MIROS"),
                closedImage: await ensureMedia("our-story/promise-04-closed.jpg", "Peaceful afternoon garden nook at MIROS"),
            },
        ],
        foundersEyebrow: "THE PEOPLE BEHIND MIROS",
        foundersHeading: "Built by people who believe in moments.",
        founders: [
            {
                slugId: "abhinandan-lodha",
                name: "Abhinandan Lodha",
                bio: "Chairperson, The House of Abhinandan Lodha — Abhinandan Lodha built The House of Abhinandan Lodha around one idea: that old industries deserve fresh thinking. After changing how India owns land, he turned to hospitality, with a simple belief that the best stays aren't remembered for their rooms but for how they made you feel. Miros is that belief, brought to life.",
                quote: "“We're now creating destinations that are rooted in emotion, curated with care, and designed to leave behind memories that last a lifetime.”",
                portrait: await ensureMedia("our-story/founder-abhinandan.png", "Portrait of Abhinandan Lodha"),
                layout: "text-left",
            },
            {
                slugId: "ranvir-bhandari",
                name: "Ranvir Bhandari",
                bio: "President, Miros Hotels & Resorts — Ranvir Bhandari has spent more than four decades in luxury hospitality, leading teams at The Oberoi Group, ITC Hotels and Soneva. Known for his people-first leadership and his passion for mentoring young hoteliers, he brings to Miros a lifetime's understanding of what makes service truly memorable: warmth that feels effortless, and care that never feels staged.",
                quote: "“Guests today don't just travel, they explore, seek and discover.”",
                portrait: await ensureMedia("our-story/founder-ranvir.png", "Portrait of Ranvir Bhandari"),
                layout: "text-right",
            },
        ],
        islandsEyebrow: "Three islands. So far.",
        islandsHeading: "Where will you stay?",
        islandsCards: [
            {
                slugId: "miros-goa",
                city: "Old Goa",
                title: "MIROS Goa",
                description: "A boutique retreat steps from Bom Jesus, with heritage walks, poolside breakfasts and Goa beyond its beaches.",
                href: "/properties/miros-goa",
                ctaLabel: "Explore Stay",
                image: await ensureMedia("destinations/goa-assagao.jpg", "MIROS Goa Old Goa boutique sanctuary"),
            },
            {
                slugId: "miros-neral",
                city: "Neral",
                title: "MIROS Neral",
                description: "Garden cottages in the Sahyadri foothills, with starlit dinners and bonfire evenings, just two hours from Mumbai.",
                href: "/properties/miros-neral",
                ctaLabel: "Explore Stay",
                image: await ensureMedia("our-story/island-neral.jpg", "MIROS Neral hillside retreat"),
            },
            {
                slugId: "miros-anjarle",
                city: "Anjarle",
                title: "MIROS Anjarle",
                description: "Amid coconut groves near Anjarle Beach, a hidden Konkan retreat of village trails, sunsets and slow pool days.",
                href: "/properties/miros-anjarle",
                ctaLabel: "Explore Stay",
                image: await ensureMedia("our-story/island-anjarle.jpg", "MIROS Anjarle coastal retreat"),
            },
        ],
        propertyIntroEyebrow: "THE BEGINNING",
        propertyIntroHeadingLines: "Made for the\ncurious traveller.",
        propertyIntroMobileHeading: "Made for the curious traveller.",
        propertyIntroDescription: "A new kind of traveller was emerging: as happy in hiking boots as in handmade loafers, as much at home in a nature reserve as at a dinner party. They wanted to see more, do more and feel more wherever they went. Miros was created for them: a place where every stay is shaped around the moments they seek. Safe. Respected. Effortlessly looked after.",
        propertyIntroCollageDesktop: await ensureMedia("our-story/neral-collage.jpg", "MIROS architecture surrounded by greenery and hills"),
        propertyIntroCollageMobile: await ensureMedia("our-story/neral-collage-mobile.jpg", "MIROS hills and waterfalls panorama"),
        ctaBanner: {
            eyebrow: "Three islands. So far.",
            headingLines: "Be part of\nthe story.",
            ctaLabel: "Book a Stay",
            ctaHref: "/#booking-search",
            secondaryCtaLabel: "Explore Destinations",
            secondaryCtaHref: "/properties/miros-goa",
            backgroundImage: ctaBgId,
        },
    }, force);
    // 4. Contact Us Page
    await upsertSingleType(strapi, "api::contact-us-page.contact-us-page", {
        seo: {
            title: "Contact Us",
            description: "Reach MIROS Hotels & Resorts for reservations, partnerships, and press or media inquiries.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: ourStoryHeroBgId,
            keywords: "Contact MIROS Hotels & Resorts, MIROS reservations, MIROS partnerships, MIROS press",
        },
        hero: {
            title: "Contact Us",
            backgroundImage: ourStoryHeroBgId,
            overlayImage: ourStoryHeroOverlayId,
        },
        formEyebrow: "Send us a message",
        formHeading: "Feel free to write",
        formFields: [
            { fieldId: "name", type: "text", label: "Name", placeholder: "Enter Name", required: true },
            { fieldId: "email", type: "email", label: "Email", placeholder: "Enter Email", required: true },
            { fieldId: "subject", type: "text", label: "Subject", placeholder: "Enter Subject", required: true },
            { fieldId: "phone", type: "tel", label: "Phone", placeholder: "Enter Phone", required: false },
            { fieldId: "message", type: "textarea", label: "Message", placeholder: "Message", required: true },
        ],
        formSubmitLabel: "Send Message",
        formResetLabel: "Clear",
        formSuccessTitle: "Thank you for writing to us.",
        formSuccessMessage: "Your inquiry has been noted by our hospitality team. We will get back to you shortly.",
        sidebarEyebrow: "Need any help?",
        sidebarHeading: "Get in touch with us",
        officeTitle: "Registered Office",
        officeAddressLines: "MIROS Hotels & Resorts,\nMumbai & Bengaluru, India",
        sidebarTabs: [
            {
                tabId: "reservations",
                label: "Reservations",
                channels: [
                    { slugId: "reservations-phone", type: "phone", title: "Central Reservations", value: "+91 72088 15975", href: "tel:+917208815975" },
                    { slugId: "reservations-email", type: "email", title: "Write email", value: "reservations@miros.co", href: "mailto:reservations@miros.co" },
                ],
            },
            {
                tabId: "partner",
                label: "Partner With Us",
                channels: [
                    { slugId: "partner-email", type: "email", title: "Write email", value: "partnerships@miros.co", href: "mailto:partnerships@miros.co" },
                ],
            },
            {
                tabId: "press",
                label: "Press & Media",
                channels: [
                    { slugId: "press-email", type: "email", title: "Write email", value: "press@miros.co", href: "mailto:press@miros.co" },
                ],
            },
        ],
    }, force);
    // 5. Press & Media Page + Articles
    const art1Img = await ensureMedia("press/press-article-01.png", "Warm sunlit living space inside MIROS");
    await upsertSingleType(strapi, "api::press-media-page.press-media-page", {
        seo: {
            title: "Press & Media",
            description: "Explore press releases, editorial features, print coverage, and media contact details for MIROS Hotels & Resorts.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: art1Img,
            keywords: "MIROS Hotels & Resorts press, MIROS media, MIROS press releases, MIROS news",
        },
        hero: {
            title: "Press & Media",
            backgroundImage: ourStoryHeroBgId,
            overlayImage: ourStoryHeroOverlayId,
        },
        tabs: "Press Release, Print, Digital",
        searchPlaceholderDesktop: "Search",
        searchPlaceholderMobile: "Search by title",
        contactCardEyebrow: "Press & Media",
        contactCardHeading: "Reach out to us",
        contactCardPhoneLabel: "Phone: +91 72088 15975",
        contactCardPhoneHref: "tel:+917208815975",
        contactCardEmail: "press@miros.co",
        contactCardEmailHref: "mailto:press@miros.co",
        ctaBanner: {
            headingLines: "Your island\nis waiting.",
            ctaLabel: "Find Your Miros",
            ctaHref: "/#destinations",
            backgroundImage: ctaBgId,
        },
    }, force);
    const existingPressCount = await strapi.documents("api::press-article.press-article").count({});
    if (existingPressCount === 0) {
        const pressArticlesData = [
            {
                slugId: "pr-old-goa-opening",
                sortOrder: 1,
                category: "Press Release",
                publication: "Business Standard",
                date: "October 12, 2026",
                title: "Inside MIROS Old Goa",
                excerpt: "A closer look at quiet spaces, heritage walks and the local character that makes Old Goa feel personal.",
                fullStory: "Just 1 km from the UNESCO-listed Basilica of Bom Jesus, MIROS Goa brings together calm residential architecture, warm natural textures, and attentive hospitality tailored to unhurried stays.\n\nEvery suite and common courtyard is designed around daylight, tactile timber, and local craft so guests experience Goa beyond its beaches.",
                imagePath: "press/press-article-01.png",
                alt: "Warm sunlit living space inside MIROS Old Goa",
            },
            {
                slugId: "pr-neral-retreat",
                sortOrder: 2,
                category: "Press Release",
                publication: "Business Standard",
                date: "October 12, 2026",
                title: "120 Acres at Matheran Foothills",
                excerpt: "MIROS Neral brings pet-friendly cottages, starlit dining and bonfire nights two hours from Mumbai.",
                fullStory: "Spread across 120 acres at the foothills of Matheran, MIROS Neral offers only five intimate cottages alongside estate cycling, horse rides, and starlit dining.\n\nThe retreat welcomes multi-generational families and pets alike.",
                imagePath: "press/press-article-02.jpg",
                alt: "Courtyard pavilion and pool view at MIROS",
            },
            {
                slugId: "pr-anjarle-konkan",
                sortOrder: 3,
                category: "Press Release",
                publication: "Business Standard",
                date: "October 12, 2026",
                title: "Anjarle & The Quieter Coast",
                excerpt: "Set among coconut groves near Anjarle Beach, MIROS Anjarle introduces slow Konkan living.",
                fullStory: "Designed for guests who value stillness and sincerity, MIROS Anjarle pairs village trails and golden sunsets with thoughtful vegetarian Konkan cuisine.\n\nFrom morning cycling through coconut groves to candle-lit dinners under the stars, each stay is anchored in local rhythm.",
                imagePath: "press/press-article-03.jpg",
                alt: "Architectural staircase and textured stonework at MIROS",
            },
            {
                slugId: "print-feature-1",
                sortOrder: 4,
                category: "Print",
                publication: "Forbes India",
                date: "October 12, 2026",
                title: "Small Islands of Wonder",
                excerpt: "Why MIROS Hotels & Resorts is building around moments rather than templates.",
                fullStory: "Featured in print, MIROS reflects a shift in Indian boutique hospitality toward unhurried pacing, residential warmth, and mindful dining.",
                imagePath: "press/press-article-02.jpg",
                alt: "MIROS courtyard architecture featured in print",
            },
            {
                slugId: "print-feature-2",
                sortOrder: 5,
                category: "Print",
                publication: "Financial Express",
                date: "October 12, 2026",
                title: "MIROS Expands Across Maharashtra & Goa",
                excerpt: "With Old Goa, Neral and Anjarle open, MIROS plans 40 hotels and resorts across India by FY30.",
                fullStory: "Print coverage highlights MIROS's expansion across Old Goa, Neral, Anjarle, and upcoming destinations in Ayodhya, North Goa, and Khopoli.",
                imagePath: "press/press-article-03.jpg",
                alt: "Quiet stone and timber corner at MIROS",
            },
            {
                slugId: "digital-feature-1",
                sortOrder: 6,
                category: "Digital",
                publication: "Hotelier India",
                date: "October 12, 2026",
                title: "Thoughtfully Veg & Paws Welcome",
                excerpt: "How MIROS crafts culturally rooted spaces for curious, multi-generational travellers.",
                fullStory: "Digital editorial exploring how MIROS crafts culturally rooted spaces with intuitive, personalised care for modern travellers.",
                imagePath: "press/press-article-01.png",
                alt: "Sunlit suite interior at MIROS Hotels & Resorts",
            },
        ];
        for (const item of pressArticlesData) {
            await strapi.documents("api::press-article.press-article").create({
                data: {
                    slugId: item.slugId,
                    sortOrder: item.sortOrder,
                    category: item.category,
                    publication: item.publication,
                    date: item.date,
                    title: item.title,
                    excerpt: item.excerpt,
                    fullStory: item.fullStory,
                    ctaLabel: "Read Story",
                    image: await ensureMedia(item.imagePath, item.alt),
                },
            });
        }
        strapi.log.info("[seed] Created press articles");
    }
    // 6. Legal Pages
    const existingLegalCount = await strapi.documents("api::legal-page.legal-page").count({});
    if (existingLegalCount === 0) {
        const legalItems = [
            {
                slug: "privacy-policy",
                title: "Privacy Policy",
                desktopCopyMaxWidth: "narrow",
                seoTitle: "Privacy Policy",
                seoDesc: "Learn how MIROS Hotels & Resorts collects, uses, and safeguards personal information shared through our website.",
                keywords: "MIROS Privacy Policy, MIROS data privacy",
                paragraphs: [
                    "This privacy policy sets out how we use and protect any information that guest(s) give us when they use this website.",
                    "We are committed to ensuring that the guest's privacy is protected. Should we ask the visitor/guest to provide certain information by which they can be identified when using this website, then the visitor/guest can be assured that it will only be used in accordance with this privacy strategy.",
                    "We at MIROS are committed to the privacy of everyone who accesses our website. It only collects personal data about the visitor/guest as needed to provide them with outstanding services, and to help process their requests or provide them with information.",
                ].join("\n\n"),
            },
            {
                slug: "terms-and-conditions",
                title: "Terms & Conditions",
                desktopCopyMaxWidth: "wide",
                seoTitle: "Terms & Conditions",
                seoDesc: "Review booking, payment, check-in verification, and stay terms for direct reservations at MIROS Hotels & Resorts.",
                keywords: "MIROS Terms and Conditions, MIROS booking terms",
                paragraphs: [
                    "You are making a booking with the hotel directly.",
                    "Please review the booking and cancellation policies for the bookings. In case you make a change or cancel the booking, the cancellation penalties specified may apply.",
                    "You may be asked to furnish the form of payment and identification proofs during check-in.",
                    "Other inclusions not listed as a part of this booking may be chargeable.",
                ].join("\n\n"),
            },
            {
                slug: "cancellation-policy",
                title: "Cancellation & Refund Policy",
                desktopCopyMaxWidth: "wide",
                seoTitle: "Cancellation & Refund Policy",
                seoDesc: "Understand MIROS Hotels & Resorts direct booking cancellation windows, refund eligibility, and no-show policies.",
                keywords: "MIROS Cancellation Policy, MIROS Refund Policy",
                paragraphs: [
                    "If cancellation is done 7 or more days prior to arrival, then the full amount will be refunded.",
                    "If cancellation is done between 5 - 7 days of arrival, then 50% of the booking amount will be charged.",
                    "If cancellation is done within 5 days of arrival, then the full amount will be charged.",
                    "If no show, then the full amount will be charged.",
                ].join("\n\n"),
            },
            {
                slug: "cookie-policy",
                title: "Cookie Policy",
                desktopCopyMaxWidth: "narrow",
                seoTitle: "Cookie Policy",
                seoDesc: "Learn what cookies are, how MIROS Hotels & Resorts uses cookies and similar technologies, and how they support your experience.",
                keywords: "MIROS Cookie Policy, website cookie policy",
                paragraphs: [
                    "We use cookies and similar technologies to make our website work effectively, understand how visitors use it, and improve your experience.",
                    "What are cookies?\nCookies are small text files stored on your device when you visit a website. They help websites remember your preferences, understand usage, and provide relevant functionality.",
                    "How we use cookies\nWe may use cookies to:\nKeep the website secure and functional\nRemember your preferences and settings\nUnderstand how visitors interact with our website\nImprove website performance and user experience\nMeasure the effectiveness of our marketing campaigns",
                ].join("\n\n"),
            },
        ];
        for (const legal of legalItems) {
            await strapi.documents("api::legal-page.legal-page").create({
                data: {
                    slug: legal.slug,
                    title: legal.title,
                    desktopCopyMaxWidth: legal.desktopCopyMaxWidth,
                    paragraphs: legal.paragraphs,
                    seo: {
                        title: legal.seoTitle,
                        description: legal.seoDesc,
                        siteName: "MIROS Hotels & Resorts",
                        ogImage: heroOgId,
                        keywords: legal.keywords,
                    },
                },
            });
        }
        strapi.log.info("[seed] Created 4 legal pages");
    }
    // 7. Journal Page + Blog Posts
    const journalOgId = await ensureMedia("destinations/goa-assagao.jpg", "MIROS Old Goa");
    await upsertSingleType(strapi, "api::journal-page.journal-page", {
        seo: {
            title: "Miros Journal",
            description: "Stories, destination guides, architectural notes, and mindful travel journals from MIROS Hotels & Resorts.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: journalOgId,
            keywords: "MIROS Journal, Old Goa travel guide, Anjarle Konkan guide, Neral Matheran guide",
        },
        hero: {
            title: "Miros Journal",
            backgroundImage: ourStoryHeroBgId,
            overlayImage: ourStoryHeroOverlayId,
        },
        latestHeading: "Latest release",
        allHeading: "All blogs",
        sortLabel: "Sort",
        sortOptions: "Most Recent, Oldest First, Most Popular",
        loadMoreLabel: "Load More",
        relatedHeading: "Read more",
        commentsHeading: "Top comments",
        commentFormHeading: "Leave a comment",
        commentFormNamePlaceholder: "Enter Name",
        commentFormEmailPlaceholder: "Enter Email",
        commentFormCommentPlaceholder: "Comment",
        commentFormSubmitLabel: "Submit",
        commentFormResetLabel: "Clear",
        commentFormSuccessMessage: "Thank you for sharing your thoughts.",
        ctaBanner: {
            headingLines: "Your island\nis waiting.",
            ctaLabel: "Find Your Miros",
            ctaHref: "/#destinations",
            backgroundImage: ctaBgId,
        },
    }, force);
    const existingBlogCount = await strapi.documents("api::blog-post.blog-post").count({});
    if (existingBlogCount === 0) {
        const sharedIntro = [
            "Old Goa brings together centuries-old heritage, quiet tree-lined lanes, and coastal calm within easy reach of the Mandovi riverfront.",
            "From the Basilica of Bom Jesus to the Se Cathedral and St. Augustine Ruins, the best way to explore is at an unhurried pace — lingering over morning poolside breakfasts before stepping out into historic Bainguinim.",
            "Whether you are here for a long weekend or a week-long retreat, Old Goa shows you a quieter, deeply personal side of Goa beyond its beaches.",
        ].join("\n\n");
        const sectionImgId = await ensureMedia("blog/blog-related-02.jpg", "Courtyard and filter coffee service at MIROS");
        const avatar1 = await ensureMedia("blog/comment-avatar-01.jpg", "Aisha Rao portrait");
        const avatar2 = await ensureMedia("blog/comment-avatar-02.jpg", "Marcus Lee portrait");
        const postsData = [
            { slug: "must-visit-north-goa-sightseeing-places", sortOrder: 0, placement: "featured", title: "Old Goa Beyond the Beaches: A Slow Heritage Walk", tag: "Stories", publishedAtDate: "2026-10-12", popularityScore: 100, ctaLabel: "Read More", imagePath: "destinations/goa-assagao.jpg", alt: "MIROS Old Goa courtyard and greenery" },
            { slug: "inside-bengaluru-stays-1", sortOrder: 1, placement: "listing", title: "Two Hours from Mumbai: 120 Acres at Neral", tag: "Retreats", publishedAtDate: "2026-10-12", popularityScore: 95, ctaLabel: "Read Story", imagePath: "blog/blog-01.jpg", alt: "Serene courtyard stay at MIROS" },
            { slug: "inside-bengaluru-stays-2", sortOrder: 2, placement: "listing", title: "Coconut Groves & Sunset Trails in Anjarle", tag: "Konkan", publishedAtDate: "2026-10-10", popularityScore: 88, ctaLabel: "Read Story", imagePath: "blog/blog-02.jpg", alt: "Sunlit reading lounge inside MIROS" },
            { slug: "inside-bengaluru-stays-3", sortOrder: 3, placement: "listing", title: "Travelling with Paws: Pet-Friendly Escapes", tag: "Stories", publishedAtDate: "2026-10-08", popularityScore: 92, ctaLabel: "Read Story", imagePath: "blog/blog-03.jpg", alt: "Warm timber staircase and textured stone walls" },
            { slug: "inside-bengaluru-stays-4", sortOrder: 4, placement: "listing", title: "Thoughtfully Veg: Seasonal Konkan Flavours", tag: "Dining", publishedAtDate: "2026-10-06", popularityScore: 84, ctaLabel: "Read Story", imagePath: "blog/blog-03.jpg", alt: "Textured plaster and warm light at MIROS" },
            { slug: "inside-bengaluru-stays-5", sortOrder: 5, placement: "listing", title: "Bonfires & Starlit Evenings in the Sahyadris", tag: "Experiences", publishedAtDate: "2026-10-04", popularityScore: 98, ctaLabel: "Read Story", imagePath: "blog/blog-02.jpg", alt: "Evening courtyard lantern glow at MIROS" },
            { slug: "inside-bengaluru-stays-6", sortOrder: 6, placement: "listing", title: "Poolside Mornings in Historic Bainguinim", tag: "Stories", publishedAtDate: "2026-10-02", popularityScore: 81, ctaLabel: "Read Story", imagePath: "blog/blog-03.jpg", alt: "Tranquil suite balcony overlooking foliage" },
            { slug: "inside-bengaluru-stays-7", sortOrder: 7, placement: "listing", title: "Cycling the Quiet Lanes of Dapoli", tag: "Konkan", publishedAtDate: "2026-09-28", popularityScore: 90, ctaLabel: "Read Story", imagePath: "blog/blog-01.jpg", alt: "Afternoon light across MIROS courtyard" },
            { slug: "inside-bengaluru-stays-8", sortOrder: 8, placement: "listing", title: "A Day Trip from Neral to Matheran", tag: "Guides", publishedAtDate: "2026-09-24", popularityScore: 86, ctaLabel: "Read Story", imagePath: "blog/blog-02.jpg", alt: "Crafted wood furnishings in MIROS residence" },
            { slug: "inside-bengaluru-stays-9", sortOrder: 9, placement: "listing", title: "Designing Islands of Wonder", tag: "Architecture", publishedAtDate: "2026-09-20", popularityScore: 79, ctaLabel: "Read Story", imagePath: "blog/blog-03.jpg", alt: "Private garden terrace at MIROS" },
            { slug: "sunset-on-the-horizon-1", sortOrder: 10, placement: "related", title: "Golden Sunsets on the Konkan Coast", tag: "Konkan", publishedAtDate: "2026-10-12", popularityScore: 95, ctaLabel: "Read Story", imagePath: "blog/blog-related-01.jpg", alt: "Sunset courtyard reflection at MIROS" },
            { slug: "sunset-on-the-horizon-2", sortOrder: 11, placement: "related", title: "Slow Mornings by the Pool", tag: "Stories", publishedAtDate: "2026-10-10", popularityScore: 88, ctaLabel: "Read Story", imagePath: "blog/blog-related-02.jpg", alt: "Morning courtyard and filter coffee at MIROS" },
            { slug: "sunset-on-the-horizon-3", sortOrder: 12, placement: "related", title: "Multi-Generational Escapes Near Mumbai", tag: "Retreats", publishedAtDate: "2026-10-08", popularityScore: 92, ctaLabel: "Read Story", imagePath: "blog/blog-02.jpg", alt: "Evening lounge inside MIROS" },
        ];
        for (const p of postsData) {
            const createdPost = await strapi.documents("api::blog-post.blog-post").create({
                data: {
                    slug: p.slug,
                    sortOrder: p.sortOrder,
                    placement: p.placement,
                    title: p.title,
                    excerpt: "A closer look at quiet spaces, thoughtful details and the local character that makes every MIROS island unique.",
                    tag: p.tag,
                    categories: "stories, experiences",
                    author: "Anika",
                    date: "October 12, 2026",
                    publishedAtDate: p.publishedAtDate,
                    popularityScore: p.popularityScore,
                    ctaLabel: p.ctaLabel,
                    image: await ensureMedia(p.imagePath, p.alt),
                    introParagraphs: sharedIntro,
                    sectionHeading: "Slow Exploration",
                    sectionImage: sectionImgId,
                    closingParagraphs: sharedIntro,
                },
            });
            const commentsSeed = [
                { author: "Aisha Rao", avatar: avatar1, text: "This captures the unhurried charm of Old Goa beautifully." },
                { author: "Marcus Lee", avatar: avatar2, text: "Cannot wait to plan a weekend trip with our dog to Neral." },
            ];
            for (const c of commentsSeed) {
                await strapi.documents("api::blog-comment.blog-comment").create({
                    data: {
                        author: c.author,
                        avatar: c.avatar,
                        text: c.text,
                        isApproved: true,
                        blogPost: createdPost.documentId,
                    },
                });
            }
        }
        strapi.log.info("[seed] Created blog posts and comments");
    }
    // 8. Offers Page + Offers
    const offerOgId = await ensureMedia("offers/offer-stay-longer.jpg", "Pool deck at dusk with warm courtyard lighting");
    await upsertSingleType(strapi, "api::offers-page.offers-page", {
        seo: {
            title: "Offers",
            description: "Seasonal offers and privileges across the Miros collection.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: offerOgId,
            keywords: "MIROS Offers, Stay 3 Pay 2 Goa, A Day at Neral, MIROS deals",
        },
        hero: {
            title: "Offers",
            subtitle: "Your next escape just got a little sweeter.",
            backgroundImage: ourStoryHeroBgId,
            overlayImage: ourStoryHeroOverlayId,
        },
        featuredEyebrow: "Featured",
        featuredHeading: "Our most-loved offers this season",
        allOffersEyebrow: "CURATED OFFERS",
        allOffersHeading: "A Little Extra, On Us",
        allOffersTabs: "All, Long stays, Early bird, Weekend, Celebrations, Family, Book direct",
        hotelFilterLabel: "Hotel",
        allHotelsOption: "All hotels",
        loadMoreLabel: "Load more",
        helpStripHeading: "Not sure which offer fits?",
        helpStripDescription: "Our Central Reservations team can match dates, hotels and rooms to the best rate for you.",
        helpStripPhoneLabel: "Call +91 72088 15975",
        helpStripPhoneHref: "tel:+917208815975",
        helpStripEmailLabel: "Email reservations@miros.co",
        helpStripEmailHref: "mailto:reservations@miros.co",
    }, force);
    const offersSeed = [
        {
            slugId: "stay-3-pay-2",
            sortOrder: 1,
            isFeatured: true,
            categoryTab: "Long stays",
            eyebrow: "STAYS · Stay 3, Pay 2",
            title: "Stay 3, Pay 2",
            summary: "Stay three nights and pay for just two. More time for heritage walks, slow breakfasts and poolside afternoons.",
            validityLine: "Subject to availability · Terms apply",
            hotelsSummary: "Valid at Miros Goa (Old Goa)",
            bookBy: "31 Mar 2027",
            stayDates: "Now – 30 Apr 2027",
            stayTill: "30 Apr 2027",
            minimumStay: "3 nights",
            blackoutDates: "24 Dec – 1 Jan",
            promoCode: "STAY3PAY2",
            inclusions: [
                "Complimentary 3rd night when booking 3 consecutive nights",
                "Daily complimentary breakfast included",
                "Poolside breakfast option on request",
                "Complimentary Wi-Fi throughout your stay",
            ].join("\n"),
            eligibleHotels: [
                { name: "Miros Goa", location: "Old Goa, Goa" },
            ],
            terms: [
                "Subject to availability; terms apply.",
                "Valid on direct bookings via the Miros website or Central Reservations.",
                "Cannot be combined with other offers or Miros Circle complimentary nights.",
            ].join("\n"),
            imagePath: "offers/offer-stay-longer.jpg",
            alt: "Pool deck at dusk with warm courtyard lighting",
        },
        {
            slugId: "day-at-neral",
            sortOrder: 2,
            isFeatured: true,
            categoryTab: "Weekend",
            eyebrow: "DAY OUT · ₹3,000 per person",
            title: "A Day at Neral",
            summary: "Trade the city for a day in the countryside. Enjoy a long, leisurely lunch, time by the pool and curated experiences across 120 acres, all for ₹3,000 per person.",
            validityLine: "Timings: 12 PM to 4 PM · Prior booking required",
            hotelsSummary: "Valid at Miros Neral (Matheran Foothills)",
            bookBy: "31 Mar 2027",
            stayDates: "Daily, 12 PM – 4 PM",
            stayTill: "31 Mar 2027",
            minimumStay: "Day Out",
            blackoutDates: "Long holidays",
            promoCode: "DAYATNERAL",
            inclusions: [
                "Welcome drink on arrival",
                "Long, leisurely pure-vegetarian lunch",
                "Pool access across the 120-acre retreat",
                "Outdoor games and countryside trails",
            ].join("\n"),
            eligibleHotels: [{ name: "Miros Neral", location: "Neral, Matheran Foothills" }],
            terms: [
                "Timings: 12 PM to 4 PM. Prior booking required.",
                "Subject to availability; terms apply.",
            ].join("\n"),
            imagePath: "offers/offer-weekend-reset.jpg",
            alt: "Countryside retreat at Miros Neral",
        },
        {
            slugId: "celebrate-at-miros",
            sortOrder: 3,
            isFeatured: true,
            categoryTab: "Celebrations",
            eyebrow: "Celebrations · Couple’s spa included",
            title: "Celebrate at Miros",
            summary: "For anniversaries, honeymoons and birthdays: room décor, a celebration cake and a 60-minute couple’s spa ritual.",
            validityLine: "Book by 31 Mar 2027 · Stay till 31 Mar 2027",
            hotelsSummary: "Valid at Miros Goa, Miros Neral, Miros Anjarle",
            bookBy: "31 Mar 2027",
            stayDates: "Now – 31 Mar 2027",
            stayTill: "31 Mar 2027",
            minimumStay: "2 nights",
            blackoutDates: "24 Dec – 1 Jan",
            promoCode: "CELEBRATE",
            inclusions: [
                "Bespoke floral room setup and artisanal celebration cake on arrival",
                "One 60-minute couple’s spa ritual during your stay",
                "Daily breakfast for two",
                "Complimentary late checkout subject to availability",
            ].join("\n"),
            eligibleHotels: [
                { name: "Miros Goa", location: "Old Goa, Goa" },
                { name: "Miros Neral", location: "Neral, Maharashtra" },
                { name: "Miros Anjarle", location: "Dapoli, Konkan Coast" },
            ],
            terms: [
                "Spa slot must be reserved at least 48 hours prior to arrival.",
                "Valid only on direct bookings via Miros Hotels & Resorts.",
            ].join("\n"),
            imagePath: "offers/offer-celebrate.jpg",
            alt: "Candlelit dinner by the water at dusk",
        },
        {
            slugId: "early-bird-escape",
            sortOrder: 4,
            isFeatured: true,
            categoryTab: "Early bird",
            eyebrow: "Early bird · 20% off advance stays",
            title: "Early Bird Escape",
            summary: "Plan ahead and enjoy 20% savings when you book your retreat at least 21 days prior to arrival.",
            validityLine: "Book by 31 Mar 2027 · Stay till 30 Jun 2027",
            hotelsSummary: "Valid at all Miros resorts",
            bookBy: "31 Mar 2027",
            stayDates: "Now – 30 Jun 2027",
            stayTill: "30 Jun 2027",
            minimumStay: "2 nights",
            blackoutDates: "24 Dec – 1 Jan",
            promoCode: "EARLY20",
            inclusions: [
                "20% off best available room rate for advance reservations",
                "Complimentary breakfast included",
                "Complimentary welcome beverage on arrival",
            ].join("\n"),
            eligibleHotels: [
                { name: "Miros Goa", location: "Old Goa, Goa" },
                { name: "Miros Neral", location: "Neral, Maharashtra" },
                { name: "Miros Anjarle", location: "Dapoli, Konkan Coast" },
            ],
            terms: [
                "Reservations must be confirmed at least 21 days ahead of arrival.",
                "Valid only on direct bookings via Miros.",
            ].join("\n"),
            imagePath: "offers/offer-long-weekend.jpg",
            alt: "Sunlit suite balcony prepared for advance guests",
        },
        {
            slugId: "family-courtyard-retreat",
            sortOrder: 5,
            isFeatured: false,
            categoryTab: "Family",
            eyebrow: "Family · Multi-generational stays",
            title: "Family Courtyard Retreat",
            summary: "Guided nature trails, sports courts, and complimentary stays and meals for children under 12.",
            validityLine: "Book by 31 Mar 2027 · Stay till 31 May 2027",
            hotelsSummary: "Valid at Miros Neral, Miros Anjarle, Miros Goa",
            bookBy: "31 Mar 2027",
            stayDates: "Now – 31 May 2027",
            stayTill: "31 May 2027",
            minimumStay: "2 nights",
            blackoutDates: "24 Dec – 1 Jan",
            promoCode: "FAMILYMIROS",
            inclusions: [
                "Up to two children under 12 stay and dine free from the kids menu",
                "Guided morning cycling and garden trails",
                "Daily breakfast for the family",
            ].join("\n"),
            eligibleHotels: [
                { name: "Miros Neral", location: "Neral, Maharashtra" },
                { name: "Miros Anjarle", location: "Dapoli, Konkan Coast" },
                { name: "Miros Goa", location: "Old Goa, Goa" },
            ],
            terms: ["Applies to connecting rooms and cottages subject to availability."].join("\n"),
            imagePath: "offers/offer-slow-mornings.jpg",
            alt: "Family friendly courtyard walk and greenery",
        },
        {
            slugId: "book-direct-privileges",
            sortOrder: 6,
            isFeatured: false,
            categoryTab: "Book direct",
            eyebrow: "Book direct · Member privileges",
            title: "Book Direct Privileges",
            summary: "Reserve directly on our website or with Central Reservations to unlock curated dining credit and priority upgrades.",
            validityLine: "Book by 31 Mar 2027 · Stay till 31 Jul 2027",
            hotelsSummary: "Valid at all Miros resorts",
            bookBy: "31 Mar 2027",
            stayDates: "Now – 31 Jul 2027",
            stayTill: "31 Jul 2027",
            minimumStay: "1 night",
            blackoutDates: "24 Dec – 1 Jan",
            promoCode: "DIRECTMIROS",
            inclusions: [
                "₹2,000 dining or spa credit per stay",
                "Priority complimentary upgrade subject to availability",
                "Guaranteed lowest direct tariff across all rooms",
            ].join("\n"),
            eligibleHotels: [
                { name: "Miros Goa", location: "Old Goa, Goa" },
                { name: "Miros Neral", location: "Neral, Maharashtra" },
                { name: "Miros Anjarle", location: "Dapoli, Konkan Coast" },
            ],
            terms: ["Valid exclusively for bookings made directly with Miros Hotels & Resorts."].join("\n"),
            imagePath: "offers/offer-table-for-two.jpg",
            alt: "Intimate dining table prepared for direct booking guests",
        },
    ];
    for (const offer of offersSeed) {
        const existing = await strapi.documents("api::offer.offer").findFirst({
            filters: { slugId: offer.slugId },
        });
        const offerData = {
            slugId: offer.slugId,
            sortOrder: offer.sortOrder,
            isFeatured: offer.isFeatured,
            categoryTab: offer.categoryTab,
            eyebrow: offer.eyebrow,
            title: offer.title,
            summary: offer.summary,
            validityLine: offer.validityLine,
            hotelsSummary: offer.hotelsSummary,
            bookBy: offer.bookBy,
            stayDates: offer.stayDates,
            stayTill: offer.stayTill,
            minimumStay: offer.minimumStay,
            blackoutDates: offer.blackoutDates,
            promoCode: offer.promoCode,
            inclusions: offer.inclusions,
            eligibleHotels: offer.eligibleHotels,
            terms: offer.terms,
            image: await ensureMedia(offer.imagePath, offer.alt),
        };
        if (!existing) {
            await strapi.documents("api::offer.offer").create({ data: offerData });
        }
        else if (force) {
            await strapi.documents("api::offer.offer").update({ documentId: existing.documentId, data: offerData });
        }
    }
    if (force) {
        const legacyOffer = await strapi.documents("api::offer.offer").findFirst({ filters: { slugId: "stay-longer-save-more" } });
        if (legacyOffer)
            await strapi.documents("api::offer.offer").delete({ documentId: legacyOffer.documentId });
        const legacyOffer2 = await strapi.documents("api::offer.offer").findFirst({ filters: { slugId: "weekend-reset" } });
        if (legacyOffer2)
            await strapi.documents("api::offer.offer").delete({ documentId: legacyOffer2.documentId });
    }
    // 9. Miros Circle Page (Miros Circle Page.docx)
    const heroDesktopId = await ensureMedia("miros-circle/hero-desktop.png", "MIROS Circle holiday escape with membership cards");
    const heroMobileId = await ensureMedia("miros-circle/hero-mobile.png", "MIROS Circle getaway portrait view");
    const destGoaId = await ensureMedia("miros-circle/dest-miros-goa.jpg", "Miros Old Goa lush palms and courtyard pool");
    const cardVisuals = {
        member: { tierId: "member", tierLabel: "MEMBER", memberNoLabel: "MEMBER N°", cardNumber: "MP 0003 2026" },
        gold: { tierId: "gold", tierLabel: "GOLD", memberNoLabel: "MEMBER N°", cardNumber: "MP 0002 2026" },
        black: { tierId: "black", tierLabel: "BLACK", memberNoLabel: "MEMBER N°", cardNumber: "MP 0001 2026" },
    };
    await upsertSingleType(strapi, "api::miros-circle-page.miros-circle-page", {
        seo: {
            title: "Miros Circle",
            description: "More stays. More privileges. Year after year. Miros Circle is the membership programme of Miros Hotels & Resorts.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: heroDesktopId,
            keywords: "Miros Circle, Miros membership, Miros Gold, Miros Black, HOABL landowners",
        },
        heroTitle: "Miros Circle",
        heroSubtitle: "More stays. More privileges. Year after year.",
        heroDesktopImage: heroDesktopId,
        heroMobileImage: heroMobileId,
        heroCards: [cardVisuals.member, cardVisuals.gold, cardVisuals.black],
        stickyTabs: [
            { tabId: "overview", label: "Overview" },
            { tabId: "benefits", label: "Benefits" },
            { tabId: "join", label: "Join" },
            { tabId: "destinations", label: "Destinations" },
            { tabId: "enquire", label: "How to Book" },
            { tabId: "faq", label: "FAQs" },
        ],
        stickyCtaLabel: "Become a Member",
        introEyebrow: "MIROS CIRCLE",
        introHeading: "Your circle, your privileges.",
        introDescription: "Miros Circle is the membership programme of Miros Hotels & Resorts. It opens the door to unhurried weekends, quiet retreats and journeys worth remembering, with complimentary nights, privileged rates and benefits that grow with you, year after year.",
        introHighlights: [
            {
                number: "01",
                title: "Every Miros, one card",
                description: "Access across Old Goa, Vasco, Neral and Anjarle, with more destinations on the way.",
            },
            {
                number: "02",
                title: "Savings on every stay",
                description: "Up to 25% off additional nights, spa, food and beverage, and experiences.",
            },
            {
                number: "03",
                title: "Tomorrow's holidays, today's price",
                description: "One membership fee secures five years of complimentary nights, so future holidays are locked in at today's rate.",
            },
        ],
        introCoBrandLabel: "A privilege for landowners of",
        introCoBrandLogo: await ensureMedia("miros-circle/hoabl-logo.png", "The House of Abhinandan Lodha"),
        introFounderQuote: "“With Miros, we are extending our belief in reimagining legacy industries. We're now creating destinations that are rooted in emotion, curated with care, and designed to leave behind memories that last a lifetime.”",
        introFounderName: "Abhinandan Lodha",
        introFounderRole: "Chairperson, The House of Abhinandan Lodha",
        introFounderImage: await ensureMedia("miros-circle/founder-abhinandan-circle.jpg", "Abhinandan Lodha, Chairperson, The House of Abhinandan Lodha"),
        benefitsEyebrow: "THE BENEFITS",
        benefitsHeading: "Three tiers. A deeper world of privileges.",
        benefitsDescription: "Choose the membership that fits the way you travel. Every tier opens the door to the full Miros collection.",
        benefitsTiers: [
            {
                tierId: "gold",
                name: "Gold",
                featuredBadge: "Most popular",
                cardVisual: cardVisuals.gold,
                rows: [
                    { icon: "nights", label: "Membership fee", value: "₹1,00,000* (Limited Period) + ₹10,000* AMC a year" },
                    { icon: "nights", label: "Complimentary nights", value: "7 nights a year, for 5 years" },
                    { icon: "access", label: "Access", value: "24 weeks a year, at all Miros resorts" },
                    { icon: "savings", label: "Savings", value: "15% off additional nights, food and beverage, spa and experiences" },
                ],
                ctaLabel: "Enquire About Gold",
            },
            {
                tierId: "black",
                name: "Black",
                cardVisual: cardVisuals.black,
                rows: [
                    { icon: "nights", label: "Membership fee", value: "₹2,10,000* (Limited Period) + ₹10,000* AMC a year" },
                    { icon: "nights", label: "Complimentary nights", value: "7 nights a year, for 5 years" },
                    { icon: "access", label: "Access", value: "52 weeks a year, at all Miros resorts" },
                    { icon: "savings", label: "Savings", value: "25% off additional nights, food and beverage, spa and experiences" },
                    { icon: "checkin", label: "Plus", value: "Early check-in · Late check-out" },
                ],
                ctaLabel: "Enquire About Black",
            },
            {
                tierId: "member",
                name: "Member",
                cardVisual: cardVisuals.member,
                rows: [
                    { icon: "nights", label: "Membership", value: "Begins with your first stay" },
                    { icon: "access", label: "Access", value: "All Miros resorts, subject to availability" },
                    { icon: "savings", label: "Savings", value: "25% off on stays" },
                    { icon: "dining", label: "Dining, spa & experiences", value: "—" },
                    { icon: "checkin", label: "Early check-in & late check-out", value: "—" },
                ],
                ctaLabel: "Ask About Membership",
            },
        ],
        benefitsFootnote: "*Taxes extra. Limited-period fees. Benefits subject to availability. T&C apply.",
        joinEyebrow: "JOIN MIROS CIRCLE",
        joinHeading: "Your membership\nawaits.",
        joinDescription: "Joining is simple. Your Miros Circle journey can begin with your very first stay, or you can unlock Gold or Black today at a limited-period fee.",
        joinWays: [
            {
                title: "Member",
                description: "Sign up at any Miros property during your stay.",
            },
            {
                title: "Gold & Black",
                description: "Share your details below, and our team will call you to complete your membership.",
            },
        ],
        joinFormHeading: "Request a Callback",
        joinFullNamePlaceholder: "Full Name *",
        joinMobilePlaceholder: "Mobile Number *",
        joinEmailPlaceholder: "Email Address *",
        joinTierPlaceholder: "Membership of Interest",
        joinTierOptions: "Gold, Black, Not sure yet",
        joinConsentLabel: "I agree to be contacted by Miros Hotels & Resorts about Miros Circle.",
        joinSubmitLabel: "Request a Callback",
        joinSuccessMessage: "Thank you! Our Miros Circle team will be in touch shortly.",
        joinCallPrompt: "Prefer to talk now? Call us on +91 72088 15975",
        joinCallHref: "tel:+917208815975",
        howToBookEyebrow: "HOW TO BOOK",
        howToBookHeading: "How can you book your Miros Circle stay?",
        howToBookSteps: [
            { number: "01", title: "Reach out", description: "Call Miros Central Reservations on +91 72088 15975, or use the form." },
            { number: "02", title: "Choose your destination", description: "Pick a Miros and share your preferred dates." },
            { number: "03", title: "Confirm your stay", description: "We'll check availability and apply your tier's benefits to the booking." },
            { number: "04", title: "Enjoy your stay", description: "Your member savings apply to additional nights, spa, food and beverage, and experiences." },
        ],
        formEyebrow: "MIROS CIRCLE RESERVATIONS",
        formHeading: "Enquire about your stay",
        formDescription: "Share your details and preferred dates, and we'll take care of the rest. Prefer to talk now? Call +91 72088 15975.",
        formFullNamePlaceholder: "Enter Full Name *",
        formMobilePlaceholder: "Enter Mobile Number *",
        formProjectPlaceholder: "Enter Membership / HOABL Project *",
        formDestinationPlaceholder: "Select Destination *",
        formDestinationOptions: "Miros Old Goa, Miros Vasco, Miros Neral, Miros Anjarle",
        formCheckInPlaceholder: "Check-in Date",
        formCheckOutPlaceholder: "Check-out Date",
        formGuestsPlaceholder: "Number of Guests",
        formGuestsOptions: "1 Guest, 2 Guests, 3 Guests, 4 Guests, 5+ Guests",
        formCodePlaceholder: "Enter Membership Number",
        formSubmitLabel: "Send Enquiry",
        formResetLabel: "Clear",
        formDisclaimer: "I agree to be contacted by Miros Hotels & Resorts about Miros Circle. Call Central Reservations on +91 72088 15975 for immediate assistance.",
        formSuccessMessage: "Thank you! Our Miros Circle team will be in touch shortly.",
        destinationsEyebrow: "OUR DESTINATIONS",
        destinationsHeading: "A collection that keeps growing.",
        destinationsDescription: "By FY30, the Miros collection will be 40 hotels and resorts strong across India, and every new destination opens to existing members.",
        destinationsOpeningSoon: "Opening soon: Ayodhya · North Goa · Khopoli",
        destinationsItems: [
            {
                slugId: "miros-old-goa",
                title: "Miros Old Goa",
                description: "A quaint stay on the heritage side of Goa, full of old-world charm.",
                ctaLabel: "Explore Property",
                href: "/properties/miros-goa",
                image: destGoaId,
            },
            {
                slugId: "miros-vasco",
                title: "Miros Vasco",
                description: "Sculpted dome villas, each opening onto its own lit pool.",
                ctaLabel: "Explore Property",
                href: "/properties/miros-goa",
                image: await ensureMedia("destinations/goa-assagao.jpg", "Miros Vasco Goa villas"),
            },
            {
                slugId: "miros-neral",
                title: "Miros Neral",
                description: "A refreshing retreat amidst nature, a short drive from Mumbai.",
                ctaLabel: "Explore Property",
                href: "/properties/miros-neral",
                image: await ensureMedia("miros-circle/dest-miros-neral.jpg", "Miros Neral mountain foothill villas"),
            },
            {
                slugId: "miros-anjarle",
                title: "Miros Anjarle",
                description: "A slower pace of life along the Konkan coast.",
                ctaLabel: "Explore Property",
                href: "/properties/miros-anjarle",
                image: await ensureMedia("miros-circle/dest-miros-anjarle.jpg", "Miros Anjarle coastal horizon along the Konkan shores"),
            },
        ],
        faqEyebrow: "GOOD TO KNOW",
        faqHeading: "Frequently asked questions",
        faqItems: [
            {
                slugId: "what-is-circle",
                question: "What is Miros Circle?",
                answer: "Miros Circle is the membership programme of Miros Hotels & Resorts, offering complimentary nights, privileged rates and benefits across every Miros resort.",
            },
            {
                slugId: "who-can-join",
                question: "Who can join?",
                answer: "Anyone. The Member tier begins with your first stay, while Gold and Black are available at a limited-period membership fee.",
            },
            {
                slugId: "become-member",
                question: "How do I become a Member?",
                answer: "Simply sign up at any Miros property during your stay.",
            },
            {
                slugId: "join-gold-black",
                question: "How do I join Gold or Black?",
                answer: "Fill in the enrolment form on this page or call +91 72088 15975, and our team will guide you through the rest.",
            },
            {
                slugId: "what-is-amc",
                question: "What is the AMC?",
                answer: "Gold and Black memberships carry an annual maintenance charge of ₹10,000 plus taxes.",
            },
            {
                slugId: "how-long-membership",
                question: "How long does my membership last?",
                answer: "Gold and Black include 7 complimentary nights a year for 5 years.",
            },
            {
                slugId: "weeks-of-access",
                question: "What does \"weeks of access\" mean?",
                answer: "It's the number of weeks each year in which you can use your membership. Gold members get 24 weeks of access a year (non-peak period), while Black members can use theirs all year round.",
            },
            {
                slugId: "which-resorts",
                question: "Which resorts can I use my membership at?",
                answer: "All Miros resorts: currently Old Goa, Vasco, Neral and Anjarle, with Ayodhya, North Goa and Khopoli opening soon. Every new destination opens to existing members.",
            },
            {
                slugId: "how-to-book-stay",
                question: "How do I book my stay?",
                answer: "Call Miros Central Reservations on +91 72088 15975, or use the booking form on this page. The team will confirm availability and apply your benefits.",
            },
            {
                slugId: "taxes-included",
                question: "Are taxes included in the membership fee?",
                answer: "No. Membership fees and AMC are exclusive of taxes.",
            },
            {
                slugId: "carry-forward",
                question: "Can unused complimentary nights be carried forward?",
                answer: "Complimentary nights are valid within each membership year and can't be carried forward. We recommend planning your stays early, and our Central Reservations team will be happy to help you make the most of every night.",
            },
        ],
        finalEyebrow: "MIROS CIRCLE",
        finalHeading: "The more you stay, the more you get.",
        finalCtaLabel: "Become a Member",
        finalBackgroundImage: destGoaId,
    }, force);
    // 10. Properties (Neral, Old Goa, Anjarle + aliases/cities)
    const roomCottageImg = await ensureMedia("properties/room-garden-cottage.jpg", "Garden View Cottage interior overlooking lush greenery");
    const roomStudioImg = await ensureMedia("properties/room-courtyard-studio.jpg", "Courtyard Studio bedroom and sunlit lounge");
    const roomSuiteImg = await ensureMedia("properties/room-garden-suite.jpg", "The Garden Suite living area and terrace");
    const promise4Closed = await ensureMedia("our-story/promise-04-closed.jpg", "Pool and garden courtyard at MIROS");
    const promise2Closed = await ensureMedia("our-story/promise-02-closed.jpg", "Morning breakfast ritual at the table");
    const promise3Closed = await ensureMedia("our-story/promise-03-closed.jpg", "Evening veranda illuminated at dusk");
    const galleryDetail = await ensureMedia("properties/gallery-room-detail.jpg", "Sunlit cottage interior detail");
    const sharedAmenities = [
        { icon: "balcony", label: "Private Balcony" },
        { icon: "wifi", label: "Complimentary Wi-Fi" },
        { icon: "ac", label: "Air Conditioning" },
        { icon: "living-room", label: "Living Room" },
        { icon: "workspace", label: "Workspace & Desk" },
    ];
    const sharedBookingFields = [
        { fieldId: "checkIn", label: "Check-in", placeholder: "Add date", showChevron: false },
        { fieldId: "checkOut", label: "Check-out", placeholder: "Add date", showChevron: false },
        {
            fieldId: "guests",
            label: "Guests",
            placeholder: "2 guests",
            defaultValue: "2 guests",
            options: "1 guest, 2 guests, 3 guests, 4 guests, 5+ guests",
            showChevron: true,
        },
    ];
    const overlayImgId = await ensureMedia("properties/hero-courtyard.jpg", "Sunlit courtyard gardens at MIROS");
    const introDesktopId = await ensureMedia("our-story/neral-collage.jpg", "Panoramic lawns and cottages across MIROS");
    const introMobileId = await ensureMedia("our-story/neral-collage-mobile.jpg", "Hills surrounding MIROS");
    const offer1Img = await ensureMedia("offers/offer-long-weekend.jpg", "Curated offer at MIROS");
    const offer2Img = await ensureMedia("destinations/goa-assagao.jpg", "Dining at MIROS");
    const offer3Img = await ensureMedia("destinations/mumbai-bandra.jpg", "Morning sunlight in a tranquil MIROS suite");
    const exp1Img = await ensureMedia("properties/exp-celestial-evenings.jpg", "Celestial evenings and stargazing at MIROS");
    const exp2Img = await ensureMedia("properties/exp-morning-ritual.jpg", "Quiet reflection at MIROS");
    const exp3Img = await ensureMedia("properties/exp-sahyadri-trails.jpg", "Outdoor dining experience at MIROS");
    const exp4Img = await ensureMedia("properties/exp-campfire-gatherings.jpg", "Countryside lawn gathering at MIROS");
    const mapImg = await ensureMedia("properties/location-map-base.jpg", "Illustrative neighbourhood map around MIROS");
    const destBlobImg = await ensureMedia("properties/destination-neral-blob.png", "Green hills and coastal landscapes");
    const ctaBannerBg = await ensureMedia("properties/cta-invitation.jpg", "MIROS courtyard gardens at twilight");
    const neralPropertyData = {
        slug: "miros-neral",
        sortOrder: 1,
        seo: {
            title: "MIROS Neral — Matheran Foothills",
            description: "Just two hours from Mumbai, Miros Neral is a pet-friendly retreat spread across 120 acres at the foothills of Matheran.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: await ensureMedia("properties/hero-neral.jpg", "MIROS Neral architectural facade nestled amidst lush lawns"),
            keywords: "MIROS Neral, Matheran Foothills retreat, pet friendly resort near Mumbai",
        },
        propertyName: "Miros Neral",
        locationLabel: "Matheran Foothills",
        primaryImage: await ensureMedia("properties/hero-neral.jpg", "MIROS Neral architectural facade nestled amidst lush lawns"),
        overlayImage: overlayImgId,
        bookingFields: sharedBookingFields,
        bookingSubmitLabel: "Reserve Now",
        sectionTabs: [
            { tabId: "overview", label: "Overview" },
            { tabId: "rooms", label: "Rooms" },
            { tabId: "experiences", label: "Experiences" },
            { tabId: "gallery", label: "Gallery" },
            { tabId: "location", label: "Location" },
            { tabId: "destination", label: "Neral" },
            { tabId: "faq", label: "FAQs" },
        ],
        introEyebrow: "ABOUT THE PROPERTY",
        introHeading: "The countryside,\njust a drive away.",
        introDescription: "Just two hours from Mumbai, Miros Neral is a pet-friendly retreat spread across 120 acres at the foothills of Matheran, so the whole family comes along, four-legged members included. With only five cottages and a long list of experiences, from estate cycling and horse rides to starlit dinners and bonfire nights, there's always more space, and more to do, than you expect.",
        introDesktopImage: introDesktopId,
        introMobileImage: introMobileId,
        roomsEyebrow: "ACCOMMODATION",
        roomsHeading: "Find your space.",
        rooms: [
            {
                slugId: "garden-view-cottage",
                name: "Garden View Cottage",
                detailsSummary: "2 Guests · 323 sq. ft.",
                specifications: "323 sq. ft. · King Bed · Garden View · Private Balcony",
                price: "₹9,500",
                priceSuffix: "/ night",
                modalRateUnit: "/ night",
                ctaLabel: "Book This Cottage",
                description: "Wake up to garden views from your own private balcony, in a cottage with a separate living space and room to slow down.",
                image: roomCottageImg,
                galleryImages: [roomCottageImg, roomStudioImg, roomSuiteImg, promise4Closed].filter(Boolean),
                amenities: [
                    { icon: "ac", label: "Air Conditioning" },
                    { icon: "balcony", label: "Private Balcony" },
                    { icon: "living-room", label: "Living Room" },
                    { icon: "workspace", label: "Workspace & Desk" },
                    { icon: "wifi", label: "Complimentary Wi-Fi" },
                    { icon: "pet-friendly", label: "Pet-Friendly" },
                ],
            },
        ],
        offersEyebrow: "CURATED OFFERS",
        offersHeadingLines: "A Little Extra,\nOn Us",
        offersDescription: "Timings: 12 PM to 4 PM · Prior booking required · Subject to availability.",
        offersCtaLabel: "Explore Offers",
        offersCtaHref: "/offers",
        offersCards: [
            {
                slugId: "a-day-at-neral",
                tag: "DAY OUT",
                title: "A Day at Neral",
                description: "Trade the city for a day in the countryside. Enjoy a long, leisurely lunch, time by the pool and curated experiences across 120 acres, all for ₹3,000 per person.",
                inclusionsLine: "Includes: Welcome drink · Long lunch · Pool access · Outdoor games",
                termsLine: "Timings: 12 PM to 4 PM · Prior booking required · Subject to availability · Terms apply.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer1Img,
            },
            {
                slugId: "early-bird-neral",
                tag: "EARLY BIRD",
                title: "Early Bird Escape",
                description: "Plan ahead and enjoy 20% savings when you book at least 21 days prior to arrival.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer2Img,
            },
            {
                slugId: "family-neral",
                tag: "FAMILY",
                title: "Family Courtyard Retreat",
                description: "Complimentary stays and meals for children under 12 with guided nature trails.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer3Img,
            },
        ],
        experiencesEyebrow: "IN YOUR OWN RHYTHM",
        experiencesHeading: "The countryside, your way.",
        experiencesMobileEyebrow: "IN YOUR OWN RHYTHM",
        experiencesMobileHeading: "The countryside, your way.",
        experiencesCards: [
            { slugId: "celestial-evenings", eyebrow: "STARGAZING", title: "Celestial Evenings", description: "Stargazing by the bonfire, with stories of the night sky.", image: exp1Img },
            { slugId: "wishing-tree", eyebrow: "REFLECT", title: "The Wishing Tree", description: "Plant a wish for new beginnings.", image: exp2Img },
            { slugId: "starlit-dining", eyebrow: "INDULGE", title: "Starlit Dining", description: "Dinner, with the stars for company.", image: exp3Img },
            { slugId: "countryside-picnic", eyebrow: "GATHER", title: "Countryside Lawn Picnic", description: "A gourmet spread on wide green lawns.", image: exp4Img },
        ],
        moreExperiencesHeading: "More experiences",
        moreExperiences: [
            { title: "Estate Cycling", description: "Vintage-style bikes, scenic trails, your own pace." },
            { title: "Memory Lantern", description: "Light a lantern for the moments that matter." },
            { title: "Yoga Sessions", description: "Ease into the morning, surrounded by green." },
            { title: "Barbeque Evenings", description: "Freshly grilled, under an open sky." },
            { title: "Bonfire Nights", description: "Gather close as the day winds down." },
        ],
        experiencesNote: "Select experiences are chargeable and need advance booking.",
        galleryEyebrow: "A CLOSER LOOK",
        galleryHeading: "See Miros Neral for yourself.",
        galleryCtaLabel: "View Gallery",
        galleryMainImage: promise4Closed,
        galleryTopLeftImage: galleryDetail,
        galleryTopRightImage: promise2Closed,
        galleryBottomWideImage: promise3Closed,
        locationEyebrow: "GETTING HERE",
        locationHeading: "How to reach",
        locationMapImage: mapImg,
        locationMarkerLabel: "Miros Neral",
        locationCityLabel: "MATHERAN FOOTHILLS",
        locationParkLabel: "120-Acre Retreat",
        locationRoadLabel1: "Mumbai–Pune Expy",
        locationRoadLabel2: "NH-48",
        locationScaleLabel: "500 m",
        locationRows: [
            {
                category: "Airport",
                details: "Chhatrapati Shivaji Maharaj International Airport, Mumbai: Approx. 80 km (2 hrs)\nNavi Mumbai International Airport: Approx. 55 km (1 hr 30 mins)",
            },
            {
                category: "Rail",
                details: "Neral Railway Station: Approx. 5 km (15 mins)\nKarjat Railway Station: Approx. 17 km (40 mins)",
            },
            {
                category: "Road",
                details: "Mumbai: Approx. 80 km (2 hrs)\nNavi Mumbai: Approx. 55 km (1 hr 30 mins)\nPune: Approx. 120 km (2.5–3 hrs)\nEasily reached via the Mumbai–Pune Expressway and NH-48, then well-connected state roads to Neral.",
            },
        ],
        destinationEyebrow: "THE DESTINATION",
        destinationHeading: "Neral",
        destinationDescription: "At the foot of the Sahyadri ranges, Neral is the gateway to Matheran, India's only automobile-free hill station. Rolling hills, rivers and monsoon waterfalls surround it, along with trekking trails to forts like Peb. It's a true countryside escape, and still close enough to Mumbai and Pune for an easy getaway.",
        destinationConnectedLabel: "WELL CONNECTED TO",
        destinationConnectedPlaces: "Mumbai · Navi Mumbai · Pune · Karjat · Matheran",
        destinationImage: destBlobImg,
        faqEyebrow: "GOOD TO KNOW",
        faqHeading: "Frequently asked questions",
        faqItems: [
            { slugId: "check-in-out", question: "What are the check-in and check-out times?", answer: "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive." },
            { slugId: "breakfast", question: "Is breakfast included with my stay?", answer: "Yes, a complimentary buffet breakfast is included with every stay." },
            { slugId: "day-visit", question: "Can I visit for the day without staying overnight?", answer: "Yes. With A Day at Neral curated package, you can enjoy a long lunch, time by the pool and curated experiences for ₹3,000 per person. Prior booking is required." },
            { slugId: "food-served", question: "What kind of food is served?", answer: "Miros Neral serves pure vegetarian, multi-cuisine dining, with starlit dining, lawn picnics and barbeque evenings available on request. Please share any dietary needs before you arrive." },
            { slugId: "alcohol", question: "Do you serve alcohol?", answer: "We don't serve alcohol at Miros Neral. Here, the evenings are all about bonfires, starry skies and good company." },
            { slugId: "pet-friendly", question: "Is the property pet-friendly?", answer: "Yes. Pets are welcome in designated pet-friendly cottages and areas. Please keep them leashed in common areas and away from the pool." },
            { slugId: "matheran-distance", question: "How far is Matheran from the property?", answer: "Matheran is about 15 km away, making it an easy day trip. Peb Fort, Charlotte Lake and Bhivpuri Waterfalls are also close by." },
            { slugId: "families", question: "Is the property suitable for families with children?", answer: "Yes. There's a pool, a sports court for cricket, badminton, basketball and football, horse riding and a rabbit farm. Children must be supervised by an adult in the pool and recreation areas." },
            { slugId: "wellness", question: "What wellness facilities are available?", answer: "The property has a spa and wellness centre, a fully equipped fitness centre, and morning yoga sessions. Treatments need to be booked in advance." },
            { slugId: "events", question: "Can I host an event or celebration here?", answer: "Absolutely. With 120 acres of open lawns, starlit dining and lantern-lit evenings, Neral is made for celebrations. Get in touch with our team, and we'll share the options and take care of the arrangements." },
            { slugId: "wifi", question: "Is Wi-Fi available?", answer: "Yes. Complimentary high-speed Wi-Fi is available throughout your stay." },
            { slugId: "wheelchair", question: "Is the property wheelchair accessible?", answer: "We offer limited wheelchair accessibility. Please contact us before booking, and we'll do our best to make your stay comfortable." },
            { slugId: "best-time", question: "What's the best time to visit?", answer: "Neral is lovely all year round. The monsoon brings waterfalls and green hills, while the winter months are ideal for bonfires and clear, starry skies." },
            { slugId: "id-checkin", question: "What do I need at check-in?", answer: "A valid government-issued photo ID for every guest." },
            { slugId: "visitors", question: "Can visitors come to the property?", answer: "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM." },
            { slugId: "cancellation", question: "What is your cancellation policy?", answer: "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows." },
        ],
        ctaBanner: {
            eyebrow: "MAKE IT YOURS",
            headingLines: "Your stay starts here.",
            description: "Green by day, starlit by night.",
            ctaLabel: "Book Your Stay",
            ctaHref: "#property-booking",
            backgroundImage: ctaBannerBg,
        },
    };
    const goaPropertyData = {
        slug: "miros-goa",
        sortOrder: 2,
        seo: {
            title: "MIROS Goa — Old Goa",
            description: "Just 1 km from the UNESCO-listed Basilica of Bom Jesus, Miros Goa is a pet-friendly boutique hideaway in Old Goa's historic Bainguinim neighbourhood.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: await ensureMedia("destinations/goa-assagao.jpg", "Miros Goa Old Goa courtyard and villas"),
            keywords: "MIROS Goa, Old Goa boutique resort, Bainguinim hotel, Basilica of Bom Jesus stay",
        },
        propertyName: "Miros Goa",
        locationLabel: "Old Goa",
        primaryImage: await ensureMedia("destinations/goa-assagao.jpg", "Miros Goa Old Goa courtyard palms and villas"),
        overlayImage: overlayImgId,
        bookingFields: sharedBookingFields,
        bookingSubmitLabel: "Reserve Now",
        sectionTabs: [
            { tabId: "overview", label: "Overview" },
            { tabId: "rooms", label: "Rooms" },
            { tabId: "experiences", label: "Experiences" },
            { tabId: "gallery", label: "Gallery" },
            { tabId: "location", label: "Location" },
            { tabId: "destination", label: "Old Goa" },
            { tabId: "faq", label: "FAQs" },
        ],
        introEyebrow: "ABOUT THE PROPERTY",
        introHeading: "Goa, beyond\nthe coast",
        introDescription: "Just 1 km from the UNESCO-listed Basilica of Bom Jesus, Miros Goa is a pet-friendly boutique hideaway in Old Goa's historic Bainguinim neighbourhood, so the whole family comes along, four-legged members included. Centuries-old churches, cobbled lanes and green surroundings set the pace here: slow, personal and refreshingly different from the Goa most travellers know.",
        introDesktopImage: introDesktopId,
        introMobileImage: introMobileId,
        roomsEyebrow: "ACCOMMODATION",
        roomsHeading: "Find your space.",
        rooms: [
            {
                slugId: "signature-room",
                name: "Signature Room",
                detailsSummary: "2 Guests · 300 sq. ft.",
                specifications: "300 sq. ft. · King Bed · Garden View",
                price: "₹17,000",
                priceSuffix: "/ night",
                modalRateUnit: "/ night",
                ctaLabel: "Book This Room",
                description: "Wake up to peaceful views of landscaped gardens in a room made for slow, easy days in the heart of Old Goa.",
                image: roomCottageImg,
                galleryImages: [roomCottageImg, roomStudioImg, roomSuiteImg, promise4Closed].filter(Boolean),
                amenities: [
                    { icon: "ac", label: "Air Conditioning" },
                    { icon: "tv", label: "Smart TV" },
                    { icon: "minibar", label: "Minibar" },
                    { icon: "coffee", label: "Tea & Coffee Maker" },
                    { icon: "wardrobe", label: "Wardrobe" },
                    { icon: "bath", label: "Private Bathroom with Shower" },
                    { icon: "wifi", label: "Complimentary Wi-Fi" },
                    { icon: "pet-friendly", label: "Pet-Friendly" },
                ],
            },
            {
                slugId: "private-deck-room",
                name: "Private Deck Room",
                detailsSummary: "2 Guests · 300 sq. ft.",
                specifications: "300 sq. ft. · King Bed · Pool View · Private Deck",
                price: "₹18,000",
                priceSuffix: "/ night",
                modalRateUnit: "/ night",
                ctaLabel: "Book This Room",
                description: "Step out onto your own private deck, with views over the pool. It's the perfect spot for morning chai or a quiet evening outdoors.",
                image: roomStudioImg,
                galleryImages: [roomStudioImg, roomCottageImg, roomSuiteImg, galleryDetail].filter(Boolean),
                amenities: [
                    { icon: "ac", label: "Air Conditioning" },
                    { icon: "living-room", label: "Seating Area" },
                    { icon: "tv", label: "Smart TV" },
                    { icon: "minibar", label: "Minibar" },
                    { icon: "coffee", label: "Tea & Coffee Maker" },
                    { icon: "wardrobe", label: "Wardrobe" },
                    { icon: "bath", label: "Private Bathroom with Shower" },
                    { icon: "wifi", label: "Complimentary Wi-Fi" },
                    { icon: "pet-friendly", label: "Pet-Friendly" },
                ],
            },
            {
                slugId: "the-miros-suite",
                name: "The Miros Suite",
                detailsSummary: "750 sq. ft. · King Bed",
                specifications: "750 sq. ft. · King Bed · Garden & Resort Views",
                price: "₹25,000",
                priceSuffix: "/ night",
                modalRateUnit: "/ night",
                ctaLabel: "Book This Suite",
                description: "Room to spread out, celebrate or simply stay longer. The suite has a separate living room, a private dining area and views across the gardens and resort.",
                image: roomSuiteImg,
                galleryImages: [roomSuiteImg, roomStudioImg, roomCottageImg, promise3Closed].filter(Boolean),
                amenities: [
                    { icon: "living-room", label: "Separate Bedroom & Living Room" },
                    { icon: "dining", label: "Private Dining Area" },
                    { icon: "bath", label: "Two Bathrooms" },
                    { icon: "bath", label: "Bathtub" },
                    { icon: "wardrobe", label: "Walk-in Wardrobe" },
                    { icon: "tv", label: "Smart TV" },
                    { icon: "minibar", label: "Minibar" },
                    { icon: "coffee", label: "Tea & Coffee Maker" },
                    { icon: "wifi", label: "Complimentary Wi-Fi" },
                ],
            },
        ],
        offersEyebrow: "CURATED OFFERS",
        offersHeadingLines: "A Little Extra,\nOn Us",
        offersDescription: "Subject to availability · Terms apply.",
        offersCtaLabel: "Explore Offers",
        offersCtaHref: "/offers",
        offersCards: [
            {
                slugId: "stay-3-pay-2",
                tag: "STAYS",
                title: "Stay 3, Pay 2",
                description: "Stay three nights and pay for just two. More time for heritage walks, slow breakfasts and poolside afternoons.",
                termsLine: "Subject to availability · Terms apply.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer1Img,
            },
            {
                slugId: "celebrate-goa",
                tag: "CELEBRATIONS",
                title: "Celebrate at Miros",
                description: "Room décor, celebration cake and a 60-minute couple's spa ritual.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer2Img,
            },
            {
                slugId: "direct-goa",
                tag: "BOOK DIRECT",
                title: "Book Direct Privileges",
                description: "Unlock ₹2,000 dining credit and priority upgrades on direct reservations.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer3Img,
            },
        ],
        experiencesEyebrow: "IN YOUR OWN RHYTHM",
        experiencesHeading: "Old Goa, your way.",
        experiencesMobileEyebrow: "IN YOUR OWN RHYTHM",
        experiencesMobileHeading: "Old Goa, your way.",
        experiencesCards: [
            { slugId: "heritage-walks", eyebrow: "EXPLORE", title: "Heritage Walks", description: "Centuries of stories, explored at an unhurried pace.", image: exp1Img },
            { slugId: "poolside-breakfast", eyebrow: "INDULGE", title: "Poolside Breakfast", description: "Mornings, served by the water.", image: exp2Img },
            { slugId: "bonfire-nights", eyebrow: "GATHER", title: "Bonfire Nights", description: "Gather close as the day winds down.", image: exp4Img },
            { slugId: "spa-wellness", eyebrow: "UNWIND", title: "Spa & Wellness", description: "Spa, jacuzzi and steam, for a complete reset.", image: exp3Img },
        ],
        moreExperiencesHeading: "More experiences",
        moreExperiences: [
            { title: "Barbeque Evenings", description: "Freshly grilled, under an open sky." },
            { title: "Yoga Sessions", description: "Ease into the morning, surrounded by green." },
        ],
        experiencesNote: "Select experiences are chargeable and need advance booking.",
        galleryEyebrow: "A CLOSER LOOK",
        galleryHeading: "See Miros Goa for yourself.",
        galleryCtaLabel: "View Gallery",
        galleryMainImage: promise4Closed,
        galleryTopLeftImage: galleryDetail,
        galleryTopRightImage: promise2Closed,
        galleryBottomWideImage: promise3Closed,
        locationEyebrow: "GETTING HERE",
        locationHeading: "How to reach",
        locationMapImage: mapImg,
        locationMarkerLabel: "Miros Goa",
        locationCityLabel: "OLD GOA",
        locationParkLabel: "Bainguinim",
        locationRoadLabel1: "NH-66",
        locationRoadLabel2: "Old Goa Rd",
        locationScaleLabel: "500 m",
        locationRows: [
            {
                category: "Airport",
                details: "Goa International Airport (Dabolim): Approx. 36 km (45–60 mins)\nManohar International Airport (Mopa): Approx. 42 km (45–50 mins)",
            },
            {
                category: "Rail",
                details: "Karmali Railway Station: Approx. 2 km (5 mins)\nThivim Railway Station: Approx. 32 km (43 mins)\nMadgaon Railway Station: Approx. 43 km (1 hr)",
            },
            {
                category: "Road",
                details: "Panaji: Approx. 12 km (25 mins)\nWell connected via NH-66 and Goa's state highways, by private taxi, self-drive car or state transport bus.",
            },
        ],
        destinationEyebrow: "THE DESTINATION",
        destinationHeading: "Old Goa",
        destinationDescription: "Once the capital of Portuguese India, Old Goa is the cultural heart of the state. UNESCO-listed churches, Portuguese-era architecture and quiet, tree-lined lanes make it a place for slow exploration, from heritage walks and sacred landmarks to museums and riverside views.",
        destinationConnectedLabel: "WELL CONNECTED TO",
        destinationConnectedPlaces: "Panaji · Fontainhas · Dona Paula · Miramar · Dabolim · Mopa",
        destinationImage: destBlobImg,
        faqEyebrow: "GOOD TO KNOW",
        faqHeading: "Frequently asked questions",
        faqItems: [
            { slugId: "check-in-out", question: "What are the check-in and check-out times?", answer: "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive." },
            { slugId: "breakfast", question: "Is breakfast included with my stay?", answer: "Yes, breakfast is included with every stay. You can also ask for it to be served by the pool." },
            { slugId: "food-served", question: "What kind of food is served?", answer: "Miros Goa serves pure vegetarian, multi-cuisine dining, with outdoor dining and private dining setups available on request. Please share any dietary needs before you arrive." },
            { slugId: "alcohol", question: "Do you serve alcohol?", answer: "Yes, we serve a curated selection of alcoholic beverages. Our team will be happy to share what's available." },
            { slugId: "pet-friendly", question: "Is the property pet-friendly?", answer: "Yes. Pets are welcome in designated pet-friendly rooms and areas. Please keep them leashed in common areas and away from the pool." },
            { slugId: "airport-transfers", question: "Do you offer airport transfers?", answer: "Yes. Transfers from Dabolim and Mopa airports are available at an additional charge. Please arrange them with us in advance." },
            { slugId: "bom-jesus", question: "How far is the property from the Basilica of Bom Jesus?", answer: "Just 1 km, only a few minutes away. Se Cathedral, the Church of St. Francis of Assisi and the St. Augustine Ruins are all close by." },
            { slugId: "beaches", question: "How far are the beaches?", answer: "Miramar Beach is about 15 km away and Dona Paula about 17 km. The beaches of North and South Goa are easy to reach for a day out." },
            { slugId: "families", question: "Is the property suitable for families with children?", answer: "Yes. There are gardens, a pool, and tennis, basketball and cricket areas to enjoy. Children must be supervised by an adult in the pool and recreation areas." },
            { slugId: "wellness", question: "What wellness facilities are available?", answer: "The property has a spa, a jacuzzi and a steam room. Treatments need to be booked in advance, and the front desk can share the menu and timings." },
            { slugId: "events", question: "Can I host an event or celebration here?", answer: "Absolutely. From intimate dinners to small celebrations, we'd love to help you plan something special. Get in touch with our team, and we'll share the options and take care of the arrangements." },
            { slugId: "wifi", question: "Is Wi-Fi available?", answer: "Yes. Complimentary Wi-Fi is available throughout your stay." },
            { slugId: "id-checkin", question: "What do I need at check-in?", answer: "A valid government-issued photo ID for every guest." },
            { slugId: "visitors", question: "Can visitors come to the property?", answer: "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM." },
            { slugId: "cancellation", question: "What is your cancellation policy?", answer: "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows." },
        ],
        ctaBanner: {
            eyebrow: "MAKE IT YOURS",
            headingLines: "Your stay starts here.",
            description: "Heritage by day, bonfires by night.",
            ctaLabel: "Book Your Stay",
            ctaHref: "#property-booking",
            backgroundImage: ctaBannerBg,
        },
    };
    const anjarlePropertyData = {
        slug: "miros-anjarle",
        sortOrder: 3,
        seo: {
            title: "MIROS Anjarle — Dapoli, Konkan Coast",
            description: "Just 2 km from Anjarle Beach, Miros Anjarle is a pet-friendly retreat set among coconut groves on the Konkan coast.",
            siteName: "MIROS Hotels & Resorts",
            ogImage: await ensureMedia("our-story/island-anjarle.jpg", "Miros Anjarle Konkan coast retreat"),
            keywords: "MIROS Anjarle, Dapoli resort, Konkan coast boutique hotel, pet friendly Anjarle",
        },
        propertyName: "Miros Anjarle",
        locationLabel: "Dapoli, Konkan Coast",
        primaryImage: await ensureMedia("our-story/island-anjarle.jpg", "Miros Anjarle Konkan coast retreat"),
        overlayImage: overlayImgId,
        bookingFields: sharedBookingFields,
        bookingSubmitLabel: "Reserve Now",
        sectionTabs: [
            { tabId: "overview", label: "Overview" },
            { tabId: "rooms", label: "Rooms" },
            { tabId: "experiences", label: "Experiences" },
            { tabId: "gallery", label: "Gallery" },
            { tabId: "location", label: "Location" },
            { tabId: "destination", label: "Anjarle" },
            { tabId: "faq", label: "FAQs" },
        ],
        introEyebrow: "ABOUT THE PROPERTY",
        introHeading: "The quieter side\nof the coast.",
        introDescription: "Just 2 km from Anjarle Beach, Miros Anjarle is a pet-friendly retreat set among coconut groves on the Konkan coast, so the whole family comes along, four-legged members included. Village lanes, a pristine beach and golden sunsets set the pace here: slow, easy and far from the crowded coastline most travellers know.",
        introDesktopImage: introDesktopId,
        introMobileImage: introMobileId,
        roomsEyebrow: "ACCOMMODATION",
        roomsHeading: "Find your space.",
        rooms: [
            {
                slugId: "executive-pool-view-room",
                name: "Executive Pool View Room",
                detailsSummary: "2 Guests · 302 sq. ft.",
                specifications: "302 sq. ft. · King Bed · Pool View",
                price: "₹11,000",
                priceSuffix: "/ night",
                modalRateUnit: "/ night",
                ctaLabel: "Book This Room",
                description: "Wake up to views of the pool in a spacious room with wide windows, plenty of natural light and a separate living area.",
                image: roomStudioImg,
                galleryImages: [roomStudioImg, roomCottageImg, roomSuiteImg, promise4Closed].filter(Boolean),
                amenities: [
                    { icon: "ac", label: "Air Conditioning" },
                    { icon: "living-room", label: "Living Room" },
                    { icon: "workspace", label: "Workspace & Desk" },
                    { icon: "wifi", label: "Complimentary Wi-Fi" },
                    { icon: "pet-friendly", label: "Pet-Friendly" },
                ],
            },
        ],
        offersEyebrow: "CURATED OFFERS",
        offersHeadingLines: "A Little Extra,\nOn Us",
        offersDescription: "Subject to availability · Terms apply.",
        offersCtaLabel: "Explore Offers",
        offersCtaHref: "/offers",
        offersCards: [
            {
                slugId: "early-bird-anjarle",
                tag: "EARLY BIRD",
                title: "Early Bird Escape",
                description: "Plan ahead and enjoy 20% savings when you book at least 21 days prior to arrival.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer1Img,
            },
            {
                slugId: "family-anjarle",
                tag: "FAMILY",
                title: "Family Courtyard Retreat",
                description: "Complimentary stays and meals for children under 12 along the Konkan coast.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer2Img,
            },
            {
                slugId: "direct-anjarle",
                tag: "BOOK DIRECT",
                title: "Book Direct Privileges",
                description: "Unlock ₹2,000 dining or spa credit when you book directly with Miros.",
                ctaLabel: "View Offer",
                href: "/offers",
                image: offer3Img,
            },
        ],
        experiencesEyebrow: "IN YOUR OWN RHYTHM",
        experiencesHeading: "The Konkan, your way.",
        experiencesMobileEyebrow: "IN YOUR OWN RHYTHM",
        experiencesMobileHeading: "The Konkan, your way.",
        experiencesCards: [
            { slugId: "cycling-konkan", eyebrow: "EXPLORE", title: "Cycling Through Konkan", description: "Coconut groves, coastal roads and village trails, at your own pace.", image: exp1Img },
            { slugId: "candle-lit-dining", eyebrow: "INDULGE", title: "Candle-Lit Dining", description: "A warm, vegetarian dinner under the stars.", image: exp3Img },
            { slugId: "yoga-sessions", eyebrow: "UNWIND", title: "Yoga Sessions", description: "Mornings that begin with calm.", image: exp2Img },
            { slugId: "hammock-corner", eyebrow: "RELAX", title: "The Hammock Corner", description: "Do nothing, beautifully.", image: exp4Img },
        ],
        moreExperiencesHeading: "More to enjoy",
        moreExperiences: [
            { title: "Open-Air Jacuzzi", description: "Unwind under an open sky." },
            { title: "Spa", description: "Time to switch off completely." },
        ],
        experiencesNote: "Select experiences are chargeable and need advance booking.",
        galleryEyebrow: "A CLOSER LOOK",
        galleryHeading: "See Miros Anjarle for yourself.",
        galleryCtaLabel: "View Gallery",
        galleryMainImage: promise4Closed,
        galleryTopLeftImage: galleryDetail,
        galleryTopRightImage: promise2Closed,
        galleryBottomWideImage: promise3Closed,
        locationEyebrow: "GETTING HERE",
        locationHeading: "How to reach",
        locationMapImage: mapImg,
        locationMarkerLabel: "Miros Anjarle",
        locationCityLabel: "DAPOLI · KONKAN COAST",
        locationParkLabel: "Coconut Groves",
        locationRoadLabel1: "NH-66",
        locationRoadLabel2: "Anjarle Rd",
        locationScaleLabel: "500 m",
        locationRows: [
            {
                category: "Airport",
                details: "Chhatrapati Shivaji Maharaj International Airport, Mumbai: Approx. 237 km (5–6 hrs)\nPune International Airport: Approx. 210 km (4.5–5 hrs)",
            },
            {
                category: "Rail",
                details: "Khed Railway Station: Approx. 62 km (2 hrs)\nMangaon Railway Station: Approx. 88 km (2 hrs 30 mins)",
            },
            {
                category: "Road",
                details: "Mumbai: Approx. 230 km (5–6 hrs)\nPune: Approx. 190 km (4.5–5 hrs)\nDapoli: Approx. 30 km (45 mins)\nVia NH-66 (Mumbai–Goa Highway), then scenic state roads through the Konkan countryside.",
            },
        ],
        destinationEyebrow: "THE DESTINATION",
        destinationHeading: "Anjarle",
        destinationDescription: "An offbeat village on the Konkan coast, Anjarle is known for its clean, quiet beach, coconut groves and the hilltop Kadyavarcha Ganpati Temple overlooking the Arabian Sea. Nearby are the sea fort of Suvarnadurg, the busy fish auctions of Harnai and the red-hued shore of Ladghar. It's the Konkan as it was meant to be: unhurried and uncrowded.",
        destinationConnectedLabel: "WELL CONNECTED TO",
        destinationConnectedPlaces: "Mumbai · Pune · Dapoli · Harnai · Murud",
        destinationImage: destBlobImg,
        faqEyebrow: "GOOD TO KNOW",
        faqHeading: "Frequently asked questions",
        faqItems: [
            { slugId: "check-in-out", question: "What are the check-in and check-out times?", answer: "Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out depend on availability and may be chargeable. Just let us know before you arrive." },
            { slugId: "breakfast", question: "Is breakfast included with my stay?", answer: "Yes, a complimentary buffet breakfast is included with every stay." },
            { slugId: "food-served", question: "What kind of food is served?", answer: "Miros Anjarle serves pure vegetarian food at its multi-cuisine restaurant and open-air café, with candle-lit dining available on request. Please share any dietary needs before you arrive." },
            { slugId: "alcohol", question: "Do you serve alcohol?", answer: "We don't serve alcohol at Miros Anjarle. Here, the evenings are all about bonfires, starry skies and good company." },
            { slugId: "beach-distance", question: "How far is the beach?", answer: "Anjarle Beach is about 2 km away, just a few minutes' drive. Murud and Ladghar beaches are also close by." },
            { slugId: "pet-friendly", question: "Is the property pet-friendly?", answer: "Yes. Pets up to 15 kg are welcome for INR 3,000 + taxes per pet per night, with a pet bed, bowls and welcome treats ready on arrival. Pets need to be fully vaccinated, kept on a leash in shared spaces, and aren't allowed in the dining area, pool, spa or fitness centre." },
            { slugId: "breed-restrictions", question: "Are there any breed restrictions for pets?", answer: "We're unable to host Pit Bulls, Rottweilers, German Shepherds, Dobermans and Chow Chows." },
            { slugId: "families", question: "Is the property suitable for families with children?", answer: "Yes. There's a pool, a multipurpose court for cricket, badminton, basketball and football, indoor board games and a hammock corner. Children must be supervised by an adult in the pool and recreation areas." },
            { slugId: "wellness", question: "What wellness facilities are available?", answer: "The property has a spa, a fitness centre, an open-air jacuzzi and guided yoga sessions. Treatments need to be booked in advance." },
            { slugId: "nearby", question: "What is there to see nearby?", answer: "Kadyavarcha Ganpati Temple, Suvarnadurg Fort, Harnai Fishing Harbour and the beaches of Anjarle, Murud and Ladghar are all within easy reach." },
            { slugId: "events", question: "Can I host an event or celebration here?", answer: "Get in touch with our team, and we'll share the options and take care of the arrangements." },
            { slugId: "wifi", question: "Is Wi-Fi available?", answer: "Yes. Complimentary Wi-Fi is available throughout your stay." },
            { slugId: "id-checkin", question: "What do I need at check-in?", answer: "A valid government-issued photo ID for every guest." },
            { slugId: "visitors", question: "Can visitors come to the property?", answer: "Of course. Friends and family are welcome to visit with prior approval from the property, until 10:00 PM." },
            { slugId: "cancellation", question: "What is your cancellation policy?", answer: "Free cancellation 7 or more days prior to arrival; 50% charged between 5–7 days; full amount charged within 5 days or for no-shows." },
        ],
        ctaBanner: {
            eyebrow: "MAKE IT YOURS",
            headingLines: "Your stay starts here.",
            description: "Coconut groves by day, golden sunsets by night.",
            ctaLabel: "Book Your Stay",
            ctaHref: "#property-booking",
            backgroundImage: ctaBannerBg,
        },
    };
    const propertiesList = [
        neralPropertyData,
        goaPropertyData,
        anjarlePropertyData,
        { ...goaPropertyData, slug: "goa-assagao", sortOrder: 4 },
    ];
    for (const prop of propertiesList) {
        const existing = await strapi.documents("api::property.property").findFirst({
            filters: { slug: prop.slug },
        });
        if (!existing) {
            await strapi.documents("api::property.property").create({
                data: { publishStatus: "published", ...prop },
            });
            strapi.log.info(`[seed] Created property ${prop.slug}`);
        }
        else if (force) {
            await strapi.documents("api::property.property").update({
                documentId: existing.documentId,
                data: { publishStatus: "published", ...prop },
            });
            strapi.log.info(`[seed] Updated property ${prop.slug}`);
        }
    }
}
exports.seedMirosContent = seedMirosContent;
