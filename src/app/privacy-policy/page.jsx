import PolicyPage from "@/components/policy/PolicyPage";
import { privacyPolicy } from "@/data/policies";
import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";

const getPrivacyPolicySEO = cache(async () => {
  try {
    const response = await getPageSeo("privacy-policy");

    return (
      response?.pageSeo ||
      null
    );
  } catch (error) {
    console.error("Privacy Policy page SEO error:", error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getPrivacyPolicySEO();

  return getSEOMetadata(seo);
}

export default async function PrivacyPolicy() {
  const seo = await getPrivacyPolicySEO();
  const jsonld = getJSONLD(seo);

  return (
    <>
      {jsonld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonld }}
        />
      )}

      <PolicyPage policy={privacyPolicy} />
    </>
  );
}
