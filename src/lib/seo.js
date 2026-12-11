// lib/seo.js

export const SITE_URL = "https://www.shaktitoolsandhardwarestore.com";
export const SITE_NAME = "Shakti Tools & Hardware Store®";

// Admin se khaali string ("") aati hai, use "value nahi hai" maana jaaye
function pick(...values) {
  return values.find(
    (value) => typeof value === "string" ? value.trim() !== "" : value != null
  );
}

// Description/markdown/HTML text ko meta description ke laayak saaf karein:
// HTML tags, markdown symbols, emoji aur extra spaces hatao, ~160 chars tak kaato
export function toMetaDescription(text, maxLength = 160) {
  if (!text || typeof text !== "string") return "";

  const clean = text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/[#*_`>|~]+/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\p{Extended_Pictographic}|️/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (clean.length <= maxLength) return clean;

  const cut = clean.slice(0, maxLength - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : cut.length)}…`;
}

// Admin mein kai baar description sirf naam ya 1-2 shabd hota hai ("Back Decker"),
// aisa text meta description ke kaam ka nahi. Tab null do, taaki generated text lage.
export function usefulDescription(text, minLength = 50) {
  const clean = toMetaDescription(text);
  return clean.length >= minLength ? clean : null;
}

function parseRobots(value) {
  const robots = { index: true, follow: true };

  if (typeof value !== "string") return robots;

  value.split(",").forEach((item) => {
    const key = item.trim().toLowerCase();
    if (key === "index") robots.index = true;
    if (key === "noindex") robots.index = false;
    if (key === "follow") robots.follow = true;
    if (key === "nofollow") robots.follow = false;
  });

  return robots;
}

/**
 * Admin ke SEO data se Next.js metadata banata hai.
 *
 * `fallback` ({ title, description, canonical, image, type }) tab kaam aata hai
 * jab admin mein field khaali chhodi ho: product/category/brand page apne naam,
 * description aur image se title/description/canonical bhar dete hain.
 */
export function getSEOMetadata(seo, fallback = {}) {
  const data = seo || {};
  // Admin "facebook" key bhejta hai, purana data "og" — dono padho
  const og = data.og || data.facebook || {};
  const twitter = data.twitter || {};

  const title = pick(data.title, data.metaTitle, fallback.title);
  const description = pick(
    data.description,
    data.metaDescription,
    fallback.description
  );
  const canonical = pick(data.canonical, fallback.canonical);
  const ogImage = pick(og.image, og.image_path, fallback.image);
  const twitterImage = pick(twitter.image, twitter.image_path, ogImage);
  const robots = parseRobots(data.robots);

  if (!title && !description && !canonical && !seo) {
    return {};
  }

  const ogTitle = pick(og.title, title);
  const ogDescription = pick(og.description, description);

  return {
    ...(title && { title }),
    ...(description && { description }),
    ...(pick(data.keywords) && { keywords: data.keywords }),

    ...(canonical && { alternates: { canonical } }),

    ...(pick(data.author) && { authors: [{ name: data.author }] }),
    ...(pick(data.publisher) && { publisher: data.publisher }),

    openGraph: {
      ...(ogTitle && { title: ogTitle }),
      ...(ogDescription && { description: ogDescription }),
      ...(pick(og.url, canonical) && { url: pick(og.url, canonical) }),
      siteName: pick(og.site_name, SITE_NAME),
      locale: pick(og.locale, "en_IN"),
      type: pick(og.type, fallback.type, "website"),
      ...(ogImage && {
        images: [{ url: ogImage, alt: pick(og.image_alt, ogTitle, SITE_NAME) }],
      }),
    },

    twitter: {
      card: pick(twitter.card, "summary_large_image"),
      ...(pick(twitter.title, title) && { title: pick(twitter.title, title) }),
      ...(pick(twitter.description, description) && {
        description: pick(twitter.description, description),
      }),
      ...(twitterImage && { images: [twitterImage] }),
      ...(pick(twitter.creator) && { creator: twitter.creator }),
      ...(pick(twitter.site) && { site: twitter.site }),
    },

    robots: {
      index: robots.index,
      follow: robots.follow,
      googleBot: {
        index: robots.index,
        follow: robots.follow,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    other: {
      ...(pick(data.language) && { language: data.language }),
      ...(pick(data.distribution) && { distribution: data.distribution }),
      ...(pick(data.rating) && { rating: data.rating }),
      ...(pick(data.revisit_after) && { "revisit-after": data.revisit_after }),
      ...(pick(data.googlebot) && { googlebot: data.googlebot }),
      ...(pick(data.bingbot) && { bingbot: data.bingbot }),
      ...(pick(data.geo?.region) && { "geo.region": data.geo.region }),
      ...(pick(data.geo?.placename) && { "geo.placename": data.geo.placename }),
    },
  };
}

// Admin ka schema: pehle custom JSON, phir admin ka bana hua (resolvedJson)
function getAdminSchema(seo) {
  if (seo?.ldjson) return seo.ldjson;

  const schema = seo?.schema;
  if (!schema || schema.enabled === false || schema.enabled === "false") {
    return null;
  }

  if (pick(schema.customJson)) {
    try {
      return typeof schema.customJson === "string"
        ? JSON.parse(schema.customJson)
        : schema.customJson;
    } catch {
      // Galat JSON ho to resolvedJson / fallback par chalo
    }
  }

  return schema.resolvedJson || null;
}

/**
 * JSON-LD string banata hai. Admin ka schema ho to wo, warna `fallback`
 * (ek object ya objects ki array). `extra` hamesha saath judta hai,
 * jaise breadcrumbs.
 */
export function getJSONLD(seo, fallback = null, extra = []) {
  const admin = getAdminSchema(seo);
  let main = admin || fallback;

  // Admin ka schema aur fallback ek hi @type ke hon (jaise dono "Product"),
  // to admin mein jo field nahi hai (image, url, brand...) wo fallback se bhar do
  if (
    admin &&
    fallback &&
    !Array.isArray(admin) &&
    !Array.isArray(fallback) &&
    admin["@type"] === fallback["@type"]
  ) {
    main = { ...fallback, ...admin };
  }

  const items = [
    ...(Array.isArray(main) ? main : main ? [main] : []),
    ...extra.filter(Boolean),
  ];

  if (items.length === 0) return null;

  // "</script>" jaisa text JSON ke andar ho to bhi script tag na toote
  return JSON.stringify(items).replace(/</g, "\\u003c");
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}
