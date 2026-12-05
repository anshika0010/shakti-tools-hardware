import PolicyPage from "@/components/policy/PolicyPage";
import { shippingPolicy } from "@/data/policies";

import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";

const getShippingSEO = cache(async () => {
  try {
    const response = await getPageSeo("shipping-policy");

    return (
      response?.pageSeo ||
      null
    );
  } catch (error) {
    console.error("Shipping Policy page SEO error:", error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getShippingSEO();

  return getSEOMetadata(seo);
}

export default async function ShippingPolicy() {
  const seo = await getShippingSEO();
  const jsonld = getJSONLD(seo);

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}

      <PolicyPage policy={shippingPolicy} />
    </>
  );
}
