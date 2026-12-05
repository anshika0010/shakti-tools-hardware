import PolicyPage from "@/components/policy/PolicyPage";
import { termsAndConditions } from "@/data/policies";
import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";


const getTCSEO = cache(async () => {
  try {
    const response = await getPageSeo("terms-and-conditions");

    return (
      response?.pageSeo ||
      null
    );
  } catch (error) {
    console.error("T&C page SEO error:", error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getTCSEO();

  return getSEOMetadata(seo);
}

export default async function TermsAndConditions() {
  const seo = await getTCSEO();
  const jsonld = getJSONLD(seo);

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}

      <PolicyPage policy={termsAndConditions} />
    </>
  );
}
