import { cache } from "react";

import { getBrandBySlug } from "@/apiService/api";
import {
  getSEOMetadata,
  getJSONLD,
  breadcrumbSchema,
  usefulDescription,
  toMetaDescription,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

function safeDecode(value) {
  try {
    return value ? decodeURIComponent(value) : value;
  } catch {
    return value;
  }
}

// Admin mein SEO title/description khaali hon to brand ke naam se banao
function getBrandSeoFallback(brand, slug) {
  if (!brand?.name) return {};

  return {
    title: `${brand.name} Tools & Products - Buy Online | ${SITE_NAME}`,
    description:
      usefulDescription(brand.description) ||
      `Shop genuine ${brand.name} tools and products online at the best price from ${SITE_NAME}, Chandni Chowk, Delhi. Delivery across India.`,
    canonical: `/brands/${slug}`,
    image: brand.logo || null,
  };
}

import BrandPageClient from "./BrandPageClient ";

const getBrand = cache(async (slug) => {
  if (!slug) {
    return null;
  }

  try {
    const response = await getBrandBySlug(
      slug,
      1,
      12
    );

    return (response ??null);
  } catch (error) {
    console.error(
      "Failed to load brand:",
      error
    );

    return null;
  }
});

export async function generateMetadata({
  params,
}) {
  const resolvedParams = await params;

  const slug = Array.isArray(
    resolvedParams?.slug
  )
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  // Params encoded aate hain ("black%2Bdecker"); canonical mein sitemap jaisa
  // "black+decker" chahiye. API aur client ko pehle jaisa slug hi jaata hai.
  const seoSlug = safeDecode(slug);

  const data = await getBrand(slug);

  const seo =
    data?.brand?.seo ||
    data?.seo ||
    null;

  return getSEOMetadata(seo, getBrandSeoFallback(data?.brand, seoSlug));
}

export default async function BrandDetailsPage({
  params,
}) {
  const resolvedParams = await params;

  const slug = Array.isArray(
    resolvedParams?.slug
  )
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  // Params encoded aate hain ("black%2Bdecker"); canonical mein sitemap jaisa
  // "black+decker" chahiye. API aur client ko pehle jaisa slug hi jaata hai.
  const seoSlug = safeDecode(slug);

  const data = await getBrand(slug);

  const seo =
    data?.brand?.seo ||
    data?.seo ||
    null;

  const brand = data?.brand;
  const brandUrl = `/brands/${seoSlug}`;

  // Admin mein custom JSON ho to wo, warna brand page ka CollectionPage schema
  const jsonld = brand?.name
    ? getJSONLD(
        seo,
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${brand.name} Products`,
          url: `${SITE_URL}${brandUrl}`,
          about: {
            "@type": "Brand",
            name: brand.name,
            ...(brand.logo && { logo: brand.logo }),
          },
        },
        [
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Brands", url: "/brands" },
            { name: brand.name, url: brandUrl },
          ]),
        ]
      )
    : getJSONLD(seo);

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonld,
          }}
        />
      )}

      <BrandPageClient
        initialBrandData={data}
        initialSlug={slug}
      />
    </>
  );
}
