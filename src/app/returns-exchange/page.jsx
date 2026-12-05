import PolicyPage from "@/components/policy/PolicyPage";
import { returnPolicy } from "@/data/policies";

import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";

const getExchangeSEO = cache(async () => {
  try {
    const response = await getPageSeo("returns-exchange");

    return (
      response?.pageSeo ||
      null
    );
  } catch (error) {
    console.error("Returns Exchange page SEO error:", error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getExchangeSEO();

  return getSEOMetadata(seo);
}

export default async function ReturnExchangePolicy() {
  const seo = await getExchangeSEO();
  const jsonld = getJSONLD(seo);

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}

      <PolicyPage policy={returnPolicy} />
    </>
  );
}
