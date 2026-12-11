import { cache } from "react";
import { getProductBySlug } from "@/redux/features/product/productApi";
import {
  getSEOMetadata,
  getJSONLD,
  breadcrumbSchema,
  toMetaDescription,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import ProductPageClient  from "./ProductPageClient ";

function normalizeProductResponse(response) {
  if (!response) {
    return null;
  }

  if (response?.product) {
    return response.product;
  }

  if (response?.data?.product) {
    return response.data.product;
  }

  if (
    response?.data &&
    typeof response.data === "object" &&
    !Array.isArray(response.data)
  ) {
    return response.data;
  }

  return response;
}


function getProductImage(product) {
  const images = Array.isArray(product?.images) ? product.images : [];
  const first = images[0];

  return (
    product?.featuredimg ||
    (typeof first === "string" ? first : first?.url || first?.image) ||
    null
  );
}

// Admin mein SEO title/description khaali hon to product ke data se banao
function getProductSeoFallback(product, slug) {
  if (!product) return {};

  return {
    title: `${product.name} | ${SITE_NAME}`,
    description: toMetaDescription(
      product.description || product.title || product.name
    ),
    canonical: `/shop/${slug}`,
    image: getProductImage(product),
  };
}

function getProductSchema(product, slug) {
  const price = Number(product.salePrice || product.price);
  const url = `${SITE_URL}/shop/${slug}`;
  const image = getProductImage(product);

  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    url,
    ...(image && { image: [image] }),
    ...(product.sku && { sku: String(product.sku) }),
    description: toMetaDescription(product.description || product.name, 500),
    ...(product.brand?.name && {
      brand: { "@type": "Brand", name: product.brand.name },
    }),
    ...(Number.isFinite(price) &&
      price > 0 && {
        offers: {
          "@type": "Offer",
          url,
          price,
          priceCurrency: "INR",
          availability:
            Number(product.stock) > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
        },
      }),
  };
}

function getProductBreadcrumbs(product, slug) {
  return breadcrumbSchema([
    { name: "Home", url: "/" },
    product.category?.slug
      ? {
          name: product.category.name,
          url: `/product-categories/${product.category.slug}`,
        }
      : { name: "Shop", url: "/shop" },
    { name: product.name, url: `/shop/${slug}` },
  ]);
}

const getProduct = cache(async (slug) => {
  if (!slug) {
    return null;
  }

  try {
    const response = await getProductBySlug(slug);

    return normalizeProductResponse(response);
  } catch (error) {
    console.error("Product SEO error:", error);
    return null;
  }
});

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const slug = Array.isArray(resolvedParams?.slug)
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const product = await getProduct(slug);

  return getSEOMetadata(
    product?.seo,
    getProductSeoFallback(product, slug)
  );
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;

  const slug = Array.isArray(resolvedParams?.slug)
    ? resolvedParams.slug[0]
    : resolvedParams?.slug;

  const product = await getProduct(slug);

  const schemaJson = product
    ? getJSONLD(product.seo, getProductSchema(product, slug), [
        getProductBreadcrumbs(product, slug),
      ])
    : null;


  return (
    <>
      {schemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: schemaJson,
          }}
        />
      )}

      <ProductPageClient
        product={product}
        slug={slug}
      />
    </>
  );
}