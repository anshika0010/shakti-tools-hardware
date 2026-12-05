
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cache } from "react";
import { getSEOMetadata, getJSONLD } from "@/lib/seo";
import { getPageSeo } from "@/apiService/api";

const getDisclaimerSEO = cache(async () => {
  try {
    const response = await getPageSeo("disclaimer");

    return (
      response?.pageSeo ||
      null
    );
  } catch (error) {
    console.error("Disclaimer page SEO error:", error);
    return null;
  }
});

export async function generateMetadata() {
  const seo = await getDisclaimerSEO();

  return getSEOMetadata(seo);
}

export default async function Disclaimer() {

  const seo = await getDisclaimerSEO();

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

      <main className="min-h-screen bg-background text-text-primary">

        {/* Breadcrumb */}
        <div className="border-b border-border">
          <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2 font-oxanium text-xs uppercase tracking-[0.14em]">
              <Link
                href="/"
                className="text-primary transition-colors hover:text-primary-hover"
              >
                Home
              </Link>

              <ChevronRight className="h-3.5 w-3.5 text-text-muted" />

              <span className="text-text-muted">
                Disclaimer
              </span>
            </div>
          </div>
        </div>

        {/* Page */}
        <section className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8 lg:py-16">

          {/* Header */}
          <div className="mb-10 border-b border-border pb-10">
            <p className="mb-3 font-oxanium text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Shakti Tools & Hardware Store
            </p>

            <h1
              className="
              font-bebas
              text-5xl
              uppercase
              leading-none
              tracking-wide
              text-text-primary
              sm:text-6xl
              lg:text-7xl
            "
            >
              General
              <span className="text-primary"> Disclaimer</span>
            </h1>

            <p className="mt-6 max-w-3xl font-oxanium text-sm leading-7 text-text-secondary sm:text-base">
              Please read the following disclaimer carefully before using our
              website or purchasing our products.
            </p>
          </div>

          {/* Content */}
          <article className="space-y-10 font-oxanium text-sm leading-8 text-text-secondary sm:text-[15px]">

            {/* General Disclaimer */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                General Disclaimer
              </h2>

              <p>
                The information provided by Shakti Tools & Hardware Store is for general
                informational and educational purposes only. All information on
                the site is provided in good faith, however, we make no
                representation or warranty of any kind, express or implied,
                regarding the accuracy, adequacy, validity, reliability,
                availability, or completeness of any information on the site.
              </p>

              <p className="mt-5">
                By using our website and purchasing our products, you acknowledge
                and agree to the following disclaimers:
              </p>
            </section>

            {/* Safety and Usage Disclaimer */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Safety and Usage Disclaimer
              </h2>

              <p>
                Power tools, hand tools, measuring instruments and electrical
                equipment must be used with care. The content on the Shakti Tools
                &amp; Hardware Store® website, including product descriptions,
                guides and blog posts, is not a substitute for proper training or
                professional advice.
              </p>

              <ul className="mt-5 space-y-3 pl-5">
                <li className="relative pl-3">
                  <span className="absolute left-[-12px] top-[13px] h-1.5 w-1.5 rounded-full bg-primary" />
                  <strong className="text-text-primary">
                    Always read the manufacturer&apos;s manual
                  </strong>{" "}
                  and safety instructions before using any tool or instrument.
                </li>

                <li className="relative pl-3">
                  <span className="absolute left-[-12px] top-[13px] h-1.5 w-1.5 rounded-full bg-primary" />
                  Use suitable safety gear such as gloves, goggles and insulated
                  tools, and follow the voltage and category ratings of your
                  multimeter or tester.
                </li>

                <li className="relative pl-3">
                  <span className="absolute left-[-12px] top-[13px] h-1.5 w-1.5 rounded-full bg-primary" />
                  Work on live electrical circuits only if you are trained and
                  qualified to do so.
                </li>
              </ul>

              <p className="mt-6 font-semibold text-text-primary">
                Shakti Tools &amp; Hardware Store® is not responsible for injury,
                damage or loss caused by improper use, misuse or modification of
                any product.
              </p>
            </section>

            {/* Warranty */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Warranty and Product Performance
              </h2>

              <p>
                Product warranties, where applicable, are provided by the respective
                manufacturers as per their terms and conditions. Performance may
                vary depending on usage, working conditions, power supply and
                maintenance.
              </p>

              <p className="mt-5">
                Reviews and blog articles on our website reflect the individual
                experiences of customers or writers, and your results may differ.
              </p>
            </section>

            {/* Product Information */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Product Information and Accuracy
              </h2>

              <p>
                While we work to ensure that product information on our website
                is correct, manufacturers may occasionally change product specifications,
                models or packaging. Actual product packaging and materials may
                contain more and/or different information than that shown on our
                website.
              </p>

              <p className="mt-5">
                We recommend that you do not solely rely on the information
                presented on Shakti Tools & Hardware Store and that you always read the
                labels, manuals, warnings and directions provided with the
                product before using it.
              </p>
            </section>

            {/* Third Party Links */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Third-Party Links Disclaimer
              </h2>

              <p>
                Our website may contain links to external websites that are not
                provided or maintained by or in any way affiliated with Shakti Tools &amp; Hardware Store®. Please note that we do not guarantee the accuracy,
                relevance, timeliness, or completeness of any information on
                these external websites.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="mb-4 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Limitation of Liability
              </h2>

              <p>
                Under no circumstance shall Shakti Tools & Hardware Store, its directors,
                employees, or partners be liable to you for any loss or damage of
                any kind incurred as a result of the use of the site or reliance
                on any information provided on the site. Your use of the site and
                your reliance on any information on the site is solely at your
                own risk.
              </p>
            </section>

            {/* Contact */}
            <section
              className="
              rounded-xl
              border
              border-border
              bg-card
              p-6
              shadow-[0_6px_25px_rgba(0,0,0,0.04)]
              sm:p-8
            "
            >
              <h2 className="mb-3 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Contact Us
              </h2>

              <p>
                If you have any questions regarding this disclaimer, please
                contact us:
              </p>

              <a
                href="mailto:sths303@gmail.com"
                className="
                mt-3
                inline-block
                font-oxanium
                font-semibold
                text-primary
                transition-colors
                hover:text-primary-hover
              "
              >
                sths303@gmail.com
              </a>
            </section>

          </article>
        </section>

      </main>
    </>
  );
}