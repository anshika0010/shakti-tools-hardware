"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
  X,
} from "lucide-react";

import Breadcrumb from "../layout/Breadcrumb";
import { allFaqs, faqCategories } from "@/data/faqs";

const PHONE = "+919899588444";
const WHATSAPP_URL = "https://wa.me/919899588444";

const highlights = [
  { icon: Wrench, value: "Since 1973", label: "50+ years of trust" },
  { icon: BadgeCheck, value: "100% Genuine", label: "Trusted brands only" },
  { icon: Truck, value: "PAN India", label: "Delivery in 3–7 days" },
  { icon: ShieldCheck, value: "Secure", label: "Encrypted payments" },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState(allFaqs[0]?.question ?? null);

  const visibleFaqs = useMemo(() => {
    const term = query.trim().toLowerCase();

    return allFaqs.filter((faq) => {
      const inCategory =
        activeCategory === "all" || faq.categoryId === activeCategory;
      const matches =
        !term ||
        faq.question.toLowerCase().includes(term) ||
        faq.answer.toLowerCase().includes(term);
      return inCategory && matches;
    });
  }, [activeCategory, query]);

  const toggle = (question) =>
    setOpenQuestion((current) => (current === question ? null : question));

  const tabs = [
    { id: "all", label: "All Questions", count: allFaqs.length },
    ...faqCategories.map((c) => ({ id: c.id, label: c.label, count: c.items.length })),
  ];

  return (
    <section className="min-h-screen bg-background text-text-primary">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />

      {/* ================= BANNER ================= */}
      <div className="relative overflow-hidden bg-[#111111] text-white">
        {/* Background image */}
        <Image
          src="/images/tools.jpeg"
          alt="Hand tools and power drill laid out on a workbench"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay: left side dark for text, right side tools visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/80 to-[#111111]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[120px]"
        />

        <div className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-oxanium text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <Headphones className="h-4 w-4" />
                Help Center
              </span>

              <h1 className="mt-6 font-bebas text-5xl uppercase leading-[0.95] tracking-wide sm:text-7xl lg:text-8xl">
                Frequently Asked
                <br />
                <span className="text-primary">Questions</span>
              </h1>

              <p className="mt-5 max-w-xl font-oxanium text-sm leading-7 text-white/70 sm:text-base">
                Everything you need to know about Shakti Tools &amp; Hardware
                Store® — our products, orders, payments, shipping and more.
              </p>

           
           
            </div>

            {/* Quick contact */}
            <div className="flex flex-wrap gap-3 lg:flex-col">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-3 rounded-xl bg-primary px-6 font-oxanium text-sm font-bold uppercase tracking-wide text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex h-12 items-center gap-3 rounded-xl border border-white/20 px-6 font-oxanium text-sm font-bold uppercase tracking-wide text-white transition hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" />
                +91 98995 88444
              </a>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, value, label }) => (
              <div
                key={value}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-primary/40 hover:bg-white/[0.07]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-bebas text-xl tracking-wide sm:text-2xl">{value}</p>
                  <p className="truncate font-oxanium text-xs text-white/60">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= FAQ CONTENT ================= */}
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <p className="font-oxanium text-xs font-bold uppercase tracking-[0.2em] text-text-muted">
              Browse by topic
            </p>

            <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
              {tabs.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left font-oxanium text-sm font-semibold transition-all ${
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-md"
                        : "border-border bg-card text-text-secondary hover:border-primary/50 hover:text-text-primary"
                    }`}
                  >
                    <span className="whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        active ? "bg-black/10" : "bg-surface text-text-muted"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Visit store card */}
            <div className="mt-8 hidden rounded-2xl border border-border bg-surface p-5 lg:block">
              <MapPin className="h-6 w-6 text-primary" />
              <p className="mt-4 font-bebas text-2xl uppercase tracking-wide">
                Visit our store
              </p>
              <p className="mt-2 font-oxanium text-sm leading-6 text-text-secondary">
                Shop No. 303 &amp; 584, Old Lajpat Rai Market, Chandni Chowk,
                Delhi – 110006
              </p>
            </div>
          </aside>

          {/* FAQ list */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-6">
              <h2 className="font-bebas text-4xl uppercase tracking-wide sm:text-5xl">
                {tabs.find((t) => t.id === activeCategory)?.label}
              </h2>
              <p className="font-oxanium text-sm text-text-muted">
                Showing {visibleFaqs.length} of {allFaqs.length}
              </p>
            </div>

            {visibleFaqs.length ? (
              <div className="mt-6 space-y-3">
                {visibleFaqs.map((faq, index) => {
                  const isOpen = openQuestion === faq.question;
                  return (
                    <div
                      key={faq.question}
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-primary/60 bg-card shadow-[0_12px_30px_rgba(227,160,8,0.12)]"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(faq.question)}
                        aria-expanded={isOpen}
                        className="group flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-6"
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-oxanium text-sm font-bold transition-colors ${
                            isOpen
                              ? "bg-primary text-primary-foreground"
                              : "bg-surface text-text-muted group-hover:text-primary"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`flex-1 font-oxanium text-base font-semibold leading-6 transition-colors sm:text-lg ${
                            isOpen ? "text-primary" : "text-text-primary group-hover:text-primary"
                          }`}
                        >
                          {faq.question}
                        </span>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "rotate-45 border-primary bg-primary text-primary-foreground"
                              : "border-border text-text-secondary group-hover:border-primary group-hover:text-primary"
                          }`}
                        >
                          <Plus className="h-5 w-5" />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-6 font-oxanium text-sm leading-7 text-text-secondary sm:pl-[88px] sm:pr-16 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-border px-6 py-14 text-center">
                <Search className="mx-auto h-8 w-8 text-text-muted" />
                <p className="mt-4 font-oxanium text-base font-semibold">
                  No matching questions found
                </p>
                <p className="mt-1 font-oxanium text-sm text-text-muted">
                  Try a different word, or contact us directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("all");
                  }}
                  className="mt-5 font-oxanium text-sm font-bold uppercase tracking-wide text-primary hover:underline"
                >
                  Show all questions
                </button>
              </div>
            )}

            {/* Bottom CTA */}
            <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#111111] p-8 text-white sm:flex-row sm:items-center">
              <div>
                <p className="font-bebas text-3xl uppercase tracking-wide">
                  Didn&apos;t find your answer?
                </p>
                <p className="mt-1 font-oxanium text-sm text-white/65">
                  Our team is happy to help on call, WhatsApp or email.
                </p>
              </div>

              <Link
                href="/contact"
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-xl bg-primary px-6 font-oxanium text-sm font-bold uppercase tracking-wide text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
