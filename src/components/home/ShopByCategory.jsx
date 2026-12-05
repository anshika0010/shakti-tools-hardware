"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpRight } from "lucide-react";

import { cld } from "@/lib/cloudinary";
import { getAllProductAds } from "@/redux/features/adProducts/adProductAction";

function BrandCard({ brand }) {
  return (
    <Link
      href={brand.href}
      className="
        group
        relative
        flex
        h-[120px]
        w-full
        flex-col
        overflow-hidden
        rounded-xl
        border
        border-border
        bg-card
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-primary
        hover:shadow-[0_16px_35px_rgba(227,160,8,0.10)]
        sm:h-[160px]
        sm:rounded-2xl
        lg:h-[180px]
      "
    >
      <div
        className="relative flex flex-1 items-center justify-center p-3 sm:p-5"
        style={{ backgroundColor: brand.bgColor || "#ffffff" }}
      >
        {brand.logo ? (
          <Image
            src={cld(brand.logo, 320)}
            alt={brand.name}
            fill
            sizes="(min-width: 1024px) 18vw, 25vw"
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-105 sm:p-5"
          />
        ) : (
          <span className="text-center text-xs font-black uppercase text-text-primary sm:text-base">
            {brand.name}
          </span>
        )}
      </div>

      <div className="relative flex items-center justify-between gap-2 border-t border-border bg-card px-2 py-1.5 sm:px-4 sm:py-2.5">
        <h3 className="line-clamp-1 text-[9px] font-black uppercase tracking-tight text-text-primary transition-colors group-hover:text-primary md:text-xs lg:text-sm">
          {brand.name}
        </h3>

        <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-text-primary transition-colors group-hover:text-primary sm:block" />
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
    </Link>
  );
}

export default function ShopByCategory() {
  const dispatch = useDispatch();

  const { brands, loading, loaded, error } = useSelector(
    (state) => state.productAd || {}
  );

  useEffect(() => {
    if (!loaded && !loading) {
      dispatch(getAllProductAds());
    }
  }, [dispatch, loaded, loading]);

  // GET /api/brands → { success, count, brands: [...] }
  const apiBrands = Array.isArray(brands)
    ? brands
    : Array.isArray(brands?.brands)
      ? brands.brands
      : Array.isArray(brands?.data)
        ? brands.data
        : [];

  const brandList = apiBrands
    .filter((brand) => brand && brand.isActive !== false && brand.slug)
    .sort(
      (a, b) =>
        (a.displayOrder ?? 0) - (b.displayOrder ?? 0) ||
        (a.name || "").localeCompare(b.name || "")
    )
    .map((brand) => ({
      id: brand.id ?? brand.slug,
      name: brand.name || "Unnamed Brand",
      slug: brand.slug,
      // Slugs can contain "+" (e.g. "black+decker"), so encode them.
      href: `/brands/${encodeURIComponent(brand.slug)}`,
      logo: brand.logo || null,
      bgColor: brand.bgColor || null,
    }));

  // Tailwind classes shared by the item wrapper:
  // - Mobile/tablet: part of a horizontal scroll row, sized so exactly
  //   4 cards are visible at once (100% - 3 gaps, divided by 4).
  // - Desktop (lg+): becomes a normal grid cell, 5 per row.
  const itemWrapperClass = `
    shrink-0
    snap-start
    basis-[calc((100%-2.25rem)/4)]
    lg:basis-auto
    lg:shrink
  `;

  return (
    <section className="relative overflow-hidden bg-black/70 py-4 md:py-8 sm:py-12 lg:py-14">
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 ">
        <div className="mb-4 flex items-end justify-between gap-5 sm:mb-9">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-primary" />

              <p className="text-[7px] md:text-[10px] font-black uppercase tracking-[0.25em] text-white sm:text-xs">
                Find what you need
              </p>
            </div>

            <h2
              className="
                text-lg
                font-black
                uppercase
                leading-none
                tracking-[-0.03em]
                text-white
                sm:text-4xl
                lg:text-5xl
              "
            >
              Explore by BRANDS
            </h2>
          </div>

          <Link
            href="/brands"
            className="
              group
              hidden
              shrink-0
              items-center
              gap-2
              rounded-lg
              border
              border-white
              px-4
              py-2.5
              text-[7px]
              md:text-[10px]
              font-black
              uppercase
              tracking-wide
              text-white
              sm:inline-flex
            "
          >
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {loading && (
          <div
            className="
              flex
              gap-3
              overflow-x-auto
              [-ms-overflow-style:none]
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:gap-4
              lg:grid
              lg:grid-cols-5
              lg:gap-5
              lg:overflow-visible
            "
          >
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className={`
                  ${itemWrapperClass}
                  h-[120px]
                  animate-pulse
                  rounded-xl
                  border
                  border-border
                  bg-card
                  sm:h-[160px]
                  sm:rounded-2xl
                  lg:h-[180px]
                  ${index >= 5 ? "hidden lg:block" : ""}
                `}
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-border bg-card px-5 py-6 text-center">
            <p className="text-sm text-text-secondary">
              Unable to load brands right now.
            </p>
          </div>
        )}

        {!loading && !error && brandList.length === 0 && (
          <div className="rounded-xl border border-border bg-card px-5 py-6 text-center">
            <p className="text-sm text-text-secondary">
              No brands available right now.
            </p>
          </div>
        )}

        {!loading && !error && brandList.length > 0 && (
          <div
            className="
              flex
              gap-3
              overflow-x-auto
              snap-x
              snap-mandatory
              [-ms-overflow-style:none]
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:gap-4
              lg:grid
              lg:grid-cols-5
              lg:gap-5
              lg:overflow-visible
            "
          >
            {brandList.map((brand, index) => (
              <div
                key={brand.id}
                className={`${itemWrapperClass} ${index >= 10 ? "lg:hidden" : ""}`}
              >
                <BrandCard brand={brand} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-2 md:mt-6 sm:hidden">
          <Link
            href="/brands"
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              font-black
              uppercase
              tracking-wide
              text-text-primary
            "
          >
            <span className="border-b-2 border-primary pb-1">
              View All Brands
            </span>

            <ArrowUpRight className="h-4 w-4 text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
