"use client";

import { useRef } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import {
  Activity,
  AudioWaveform,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Disc,
  Drill,
  Droplets,
  Fan,
  Flame,
  Gauge,
  Hammer,
  HardHat,
  LayoutGrid,
  Package,
  Paintbrush,
  Pipette,
  Plug,
  PlugZap,
  Ruler,
  SatelliteDish,
  Scissors,
  Search,
  Settings,
  ShowerHead,
  Slice,
  Smartphone,
  SprayCan,
  Sprout,
  Thermometer,
  Toolbox,
  Construction,
  Wrench,
  Cable,
  Zap,
} from "lucide-react";

// Category name ke keyword se icon chuno. Order zaroori hai: pehla match jeetta hai
// (jaise "pressure washer" ko "washer" se pehle check karna hai).
const ICON_RULES = [
  [/clean/, SprayCan],
  [/magnif/, Search],
  [/heat gun/, Flame],
  [/power supply/, BatteryCharging],
  [/clamp|fluke/, Gauge],
  [/oscillo/, AudioWaveform],
  [/multimeter/, Activity],
  [/glue/, Pipette],
  [/brush/, Paintbrush],
  [/satellite/, SatelliteDish],
  [/pressure washer/, ShowerHead],
  [/washer/, CircleDot],
  [/scissor|knive|knife/, Scissors],
  [/tester/, PlugZap],
  [/adhesive|sealant/, Droplets],
  [/safety/, HardHat],
  [/measuring/, Ruler],
  [/cutter|stripper/, Slice],
  [/mobile/, Smartphone],
  [/screwdriver/, Settings],
  [/taparia/, Hammer],
  [/solder wire/, Cable],
  [/soldering station/, Thermometer],
  [/solder/, Zap],
  [/blower|vacuum|pump/, Fan],
  [/kit|storage|multitec/, Toolbox],
  [/garden|agricultur/, Sprout],
  [/crimp/, Plug],
  [/hydraulic/, Construction],
  [/grind/, Disc],
  [/impact|wrench/, Wrench],
  [/drill|demolition/, Drill],
  [/sdm/, Package],
];

function getCategoryIcon(name = "") {
  const lower = name.toLowerCase();
  const match = ICON_RULES.find(([pattern]) => pattern.test(lower));
  return match ? match[1] : LayoutGrid;
}

function toArray(source) {
  if (Array.isArray(source)) return source;
  if (Array.isArray(source?.categories)) return source.categories;
  if (Array.isArray(source?.data)) return source.data;
  if (Array.isArray(source?.data?.categories)) return source.data.categories;
  return [];
}

export default function CategoryIcons() {
  // Home page (main.jsx) getAllProductAds se categories pehle hi redux me laata hai
  const { productCateogry, loaded, error } = useSelector(
    (state) => state.productAd || {}
  );
  const scrollRef = useRef(null);

  const categories = toArray(productCateogry)
    .filter((category) => category?.name && category?.slug && !category.parentId)
    .map((category) => ({
      id: category.id ?? category.slug,
      name: category.name,
      href: `/product-categories/${encodeURIComponent(category.slug)}`,
      Icon: getCategoryIcon(category.name),
    }));

  // Data aane ke baad bhi categories na hon to section mat dikhao
  if ((loaded || error) && categories.length === 0) return null;

  const isLoading = categories.length === 0;

  const scrollBy = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="border-b border-border bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-6">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-primary" />
            <h2 className="text-base font-black uppercase tracking-tight text-text-primary sm:text-2xl">
              Shop by Category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/product-categories"
              className="mr-1 text-xs font-bold uppercase tracking-wide text-primary hover:underline sm:text-sm"
            >
              View all
            </Link>
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll categories left"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground sm:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll categories right"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground sm:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {isLoading
            ? Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="flex w-[96px] shrink-0 flex-col items-center gap-2 sm:w-[124px]"
                >
                  <div className="h-20 w-20 animate-pulse rounded-2xl bg-neutral-200 sm:h-24 sm:w-24" />
                  <div className="h-3 w-16 animate-pulse rounded bg-neutral-200" />
                </div>
              ))
            : categories.map(({ id, name, href, Icon }) => (
                <Link
                  key={id}
                  href={href}
                  className="group flex w-[96px] shrink-0 snap-start flex-col items-center gap-2 sm:w-[124px]"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-[#FFF8E6] text-[#14286E] sm:h-24 sm:w-24">
                    <Icon
                      className="h-10 w-10 transition-transform duration-300 group-hover:scale-125 sm:h-12 sm:w-12"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="line-clamp-2 text-center text-xs font-bold leading-tight text-text-primary transition-colors group-hover:text-primary sm:text-sm">
                    {name}
                  </span>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
