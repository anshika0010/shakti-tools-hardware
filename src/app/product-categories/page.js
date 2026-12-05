import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";
import ProductCategoriesPageClient from "./ProductCategory";

// SEO na mile (API down / env missing) to bhi page aur build fail na ho
const getSEO = cache(async () => {
  try {
    const response = await getPageSeo("category");
    return response?.pageSeo || null;
  } catch (error) {
    console.error("Product categories SEO error:", error?.message || error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getSEO();

  return getSEOMetadata(seo);
}

export default async function ProductCategoriesPage() {
  const seo = await getSEO();
  const jsonld = getJSONLD(seo);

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

      <ProductCategoriesPageClient />
    </>
  );
}