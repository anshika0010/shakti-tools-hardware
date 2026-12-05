import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-background text-text-primary">
      <div className="border-b border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 font-oxanium text-xs uppercase tracking-[0.14em]">
            <Link
              href="/"
              className="text-primary transition hover:text-primary-hover"
            >
              Home
            </Link>

            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />

            <span className="text-text-muted">
              About Us
            </span>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="w-full">
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-14 pt-12 sm:px-8 lg:px-10 xl:px-12 lg:pb-20 lg:pt-16">
          <div className="max-w-4xl">
            <p className="mb-4 font-oxanium text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Shakti Tools &amp; Hardware Store®
            </p>

            <h1 className="font-bebas text-4xl uppercase leading-[0.95] tracking-wide text-text-primary sm:text-5xl lg:text-7xl">
              Multimeters, Tools &amp;
              <br />
              <span className="text-primary">Measuring Instruments.</span>
              <br />
              Trusted Since 1973.
            </h1>

            <p className="mt-7 max-w-3xl font-oxanium text-sm leading-7 text-text-secondary sm:text-base">
              <strong className="text-text-primary">
                Shakti Tools &amp; Hardware Store®
              </strong>{" "}
              offers a wide range of{" "}
              <strong className="text-text-primary">
                digital and analog multimeters, clamp meters and measuring
                instruments
              </strong>{" "}
              for electricians, engineers, students and DIY users in Delhi.
              Choose from trusted brands with accurate readings, robust build
              quality and warranty-backed performance.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="w-full border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 lg:px-10 xl:px-12 lg:py-16">
          <div className="space-y-12">
            <ContentSection title="What We Stock">
              <p>
                From{" "}
                <strong className="text-text-primary">
                  screwdrivers, pliers and cutters
                </strong>{" "}
                to{" "}
                <strong className="text-text-primary">
                  drills, grinders, soldering irons and smoke absorbers
                </strong>
                , we stock essential tools for electrical, electronics and
                industrial work. Our team helps you select the right tools for
                your job and budget.
              </p>
            </ContentSection>

            <ContentSection title="Over 50 Years of Experience">
              <p>
                With over 50 years of experience and{" "}
                <strong className="text-text-primary">
                  two convenient locations in Old Lajpat Rai Market, Chandni
                  Chowk
                </strong>
                , we provide:
              </p>

              <BulletList
                items={[
                  "Genuine tools",
                  "Transparent pricing",
                  "Reliable after-sales support",
                ]}
              />

              <p className="mt-6">
                Our customers include professional contractors, panel builders,
                repair shops and hobbyists.
              </p>
            </ContentSection>

            <section className="rounded-xl border border-primary/30 bg-primary/[0.035] p-6 sm:p-8">
              <h2 className="font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                Order Online or Visit Our Store
              </h2>

              <p className="mt-4 font-oxanium text-sm leading-8 text-text-secondary sm:text-[15px]">
                Order tools and multimeters online for{" "}
                <strong className="text-text-primary">
                  delivery across India
                </strong>
                , or visit our physical store in{" "}
                <strong className="text-text-primary">
                  Old Lajpat Rai Market, Delhi‑110006
                </strong>
                . For bulk or specific brand inquiries, contact us via WhatsApp
                or call for quick assistance.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-oxanium text-sm font-semibold uppercase tracking-wider text-[#111111] transition hover:bg-primary-hover"
              >
                Contact Us
                <ChevronRight className="h-4 w-4" />
              </Link>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =====================================================
   REUSABLE CONTENT SECTION
===================================================== */

function ContentSection({ title, children }) {
  return (
    <section>
      <h2
        className="
          font-bebas
          text-3xl
          uppercase
          tracking-wide
          text-text-primary
          sm:text-4xl
        "
      >
        {title}
      </h2>

      <div
        className="
          mt-4
          font-oxanium
          text-sm
          leading-8
          text-text-secondary
          sm:text-[15px]
        "
      >
        {children}
      </div>
    </section>
  );
}

/* =====================================================
   REUSABLE BULLET LIST
===================================================== */

function BulletList({ items }) {
  return (
    <ul className="mt-5 space-y-3 pl-5">
      {items.map((item, index) => (
        <li
          key={index}
          className="
            relative
            pl-3
            font-oxanium
            text-text-secondary
          "
        >
          <span
            className="
              absolute
              left-[-12px]
              top-[13px]
              h-1.5
              w-1.5
              rounded-full
              bg-primary
            "
          />

          {item}
        </li>
      ))}
    </ul>
  );
}