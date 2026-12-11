import { cache } from "react";

import { getCategoryBySlug } from "@/apiService/api";
import {
  getSEOMetadata,
  getJSONLD,
  breadcrumbSchema,
  usefulDescription,
  toMetaDescription,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

import ProductCategoryClient from "./ProductCategoryClient";

function normalizeCategoryResponse(response) {
  if (!response) {
    return null;
  }

  const source =
    response?.data?.category ||
    response?.category ||
    response?.data ||
    response;

  if (!source || typeof source !== "object") {
    return null;
  }

  if (Array.isArray(source)) {
    return source[0] || null;
  }

  if (Array.isArray(source?.categories)) {
    return source.categories[0] || null;
  }

  return source;
}

const getCategory = cache(async (slug) => {
  if (!slug) {
    return null;
  }

  try {
    const response = await getCategoryBySlug(slug);

    return response;
  } catch (error) {
    console.error(
      "Category detail error:",
      error
    );

    return null;
  }
});

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const slug = Array.isArray(
    resolvedParams?.slug
  )
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const category = normalizeCategoryResponse(await getCategory(slug));

  return getSEOMetadata(category?.seo, getCategorySeoFallback(category, slug));
}

// Admin mein SEO title/description khaali hon to category ke naam se banao
function getCategorySeoFallback(category, slug) {
  if (!category?.name) return {};

  // Kai categories ka description sirf unka naam hai, wo meta description ke kaam ka nahi
  const description =
    usefulDescription(category.description) ||
    `Buy ${category.name} online at the best price from ${SITE_NAME}, Chandni Chowk, Delhi. Genuine brands, delivery across India.`;

  return {
    title: `${category.name} - Buy Online | ${SITE_NAME}`,
    description,
    canonical: `/product-categories/${slug}`,
    image: category.image || null,
  };
}

function getCategorySchema(category, slug) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    url: `${SITE_URL}/product-categories/${slug}`,
    ...(toMetaDescription(category.description) && {
      description: toMetaDescription(category.description, 500),
    }),
  };
}

export default async function CategoryDetailsPage({
  params,
}) {
  const resolvedParams = await params;

  const slug = Array.isArray(
    resolvedParams?.slug
  )
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const category = await getCategory(slug);

  const categoryInfo = normalizeCategoryResponse(category);

  const jsonld = categoryInfo?.name
    ? getJSONLD(categoryInfo.seo, getCategorySchema(categoryInfo, slug), [
        breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Categories", url: "/product-categories" },
          { name: categoryInfo.name, url: `/product-categories/${slug}` },
        ]),
      ])
    : null;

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

      <ProductCategoryClient
        initialCategory={category}
        initialSlug={slug}
      />
    </>
  );
}