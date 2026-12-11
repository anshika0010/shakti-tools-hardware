import { getSEOMetadata, getJSONLD, SITE_NAME, SITE_URL } from "@/lib/seo";

// Admin mein home page ka schema na ho to Google ko dukaan ki basic jaankari do
const STORE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    "@id": `${SITE_URL}/#store`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/shaktit%26h.webp`,
    image: `${SITE_URL}/images/shaktit%26h.webp`,
    telephone: "+91-9899588444",
    email: "sths303@gmail.com",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "303 & 584, Old Lajpat Rai Market, Chandni Chowk",
      addressLocality: "Delhi",
      postalCode: "110006",
      addressRegion: "DL",
      addressCountry: "IN",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
  },
];
import { getPageSeo } from "@/apiService/api";
import { getBannersApi } from "@/redux/features/banner/bannerApi";
import Main from "./main";

// Home page har 5 minute mein background mein dobara banega, taaki admin se
// badle hue banners aur SEO bina naye build ke site par aa jaayein
export const revalidate = 300;

// API se description na aaye tab bhi page par ye description rahega.
// Text apne hisaab se badal lena.
const DEFAULT_DESCRIPTION =
  "Buy digital and analog multimeters, clamp meters, power tools, hand tools and measuring instruments online at Shakti Tools & Hardware Store®, Chandni Chowk, Delhi. Genuine brands, delivery across India.";

export async function generateMetadata() {
  let metadata;

  try {
    const response = await getPageSeo("home");

    metadata = await getSEOMetadata(response?.pageSeo, { canonical: "/" });
  } catch (error) {
    console.error("Home SEO error:", error);

    metadata = await getSEOMetadata(null, { canonical: "/" });
  }

  return {
    ...metadata,
    description: metadata?.description || DEFAULT_DESCRIPTION,
  };
}

export default async function Home() {
  // SEO aur banners ek saath mangao, taaki server ka time kam lage
  const [seoResponse, initialBanners] = await Promise.all([
    getPageSeo("home").catch((error) => {
      console.error("Home SEO error:", error);
      return null;
    }),

    // Banners na milein to null; tab Hero pehle ki tarah browser mein fetch kar lega
    getBannersApi().catch(() => null),
  ]);

  const seo =
    seoResponse?.data?.seo ||
    seoResponse?.seo ||
    seoResponse?.data ||
    seoResponse;

  const jsonld = getJSONLD(seo, STORE_SCHEMA);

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

      <Main initialBanners={initialBanners} />
    </>
  );
}