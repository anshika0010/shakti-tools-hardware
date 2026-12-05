import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import FooterAbout from "./FooterAbout";

const brandLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about-us" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Blog", href: "/blogs" },
  { label: "Social Media", href: "#follow-us" },
  { label: "FAQ's", href: "/faq" },
  { label: "Price Lists", href: "/products" },
  { label: "Login", href: "/login" },
];

const shopLinksLeft = [
  { label: "Multimeters", href: "/product-categories/multimeters" },
  { label: "Impact Wrench & Drivers", href: "/product-categories/impact-wrench-drivers" },
  { label: "FLUKE", href: "/product-categories/fluke" },
  { label: "Crimping Tools", href: "/product-categories/crimping-tools" },
  { label: "Multitec Tools", href: "/product-categories/multitec-tools" },
  { label: "Pressure Washers", href: "/product-categories/pressure-washers" },
  { label: "Blowers, Vacuums & Pumps", href: "/product-categories/blowers-vacuums-pumps" },
  { label: "Soldering Station", href: "/product-categories/soldering-station" },
  { label: "Screwdriver Sets", href: "/product-categories/screwdriver-sets" },
  { label: "Cutters & Strippers", href: "/product-categories/cutters-strippers" },
];

const shopLinksRight = [
  { label: "Drilling & Demolition Tools", href: "/product-categories/drilling-demolition-tools" },
  { label: "Grinding & Cutting Tools", href: "/product-categories/grinding-cutting-tools" },
  { label: "Jainson Hydraulic Tools", href: "/product-categories/jainson-hydraulic-tools" },
  { label: "Soldering Products", href: "/product-categories/soldering-products" },
  { label: "Gardening & Agricultural Machinery", href: "/product-categories/gardening-agricultural-machinery" },
  { label: "Tool Kits & Storage", href: "/product-categories/tool-kits-storage" },
  { label: "Solder Wire", href: "/product-categories/solder-wire" },
  { label: "Taparia Tools", href: "/product-categories/taparia-tools" },
  { label: "Mobile Tools", href: "/product-categories/mobile-tools" },
  { label: "More...", href: "/product-categories" },
];

const supportLinks = [
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Return & Refund", href: "/returns-exchange" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

// TODO: Shakti ke asli Facebook / Instagram / YouTube links yahan daalne hain
const socialLinks = [
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "YouTube", href: "#", icon: FaYoutube },
  { label: "WhatsApp", href: "https://wa.me/919899588444", icon: FaWhatsapp },
];

function LinkList({ links }) {
  return (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="text-[15px] text-white transition-colors hover:text-[#E3A008]"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ColumnHeading({ children }) {
  return (
    <h3 className="text-base font-bold uppercase tracking-[0.2em] text-[#E3A008]">
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-[#111111]">
      <div className="bg-[#0B1F3A] text-[#FFFFFF]">
        <div className="mx-auto max-w-[1700px] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_0.9fr_2fr_1fr] lg:gap-10">

            {/* Logo + description + contact */}
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="inline-flex shrink-0 items-center gap-3">
                <img
                  src="/images/shaktit&h.webp"
                  alt="Shakti Tools & Hardware Store®"
                  className="h-12 w-auto object-contain sm:h-14"
                />
                <span className="text-lg font-bold leading-tight text-white sm:text-xl">
                  Shakti Tools &amp; Hardware Store
                  <sup className="ml-0.5 text-xs">®</sup>
                </span>
              </Link>

              <FooterAbout />

              <div className="mt-7 space-y-3">
                <div className="flex items-start gap-3 text-[15px] text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E3A008]" />
                  <span>
                    303 &amp; 584, Old Lajpat Rai Market, Chandni Chowk,
                    Delhi – 110006
                  </span>
                </div>

                <a
                  href="mailto:sths303@gmail.com"
                  className="flex items-center gap-3 text-[15px] text-white transition-colors hover:text-[#E3A008]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#E3A008]" />
                  <span>sths303@gmail.com</span>
                </a>

                <a
                  href="tel:+919899588444"
                  className="flex items-center gap-3 text-[15px] text-white transition-colors hover:text-[#E3A008]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E3A008]" />
                  <span>9899588444</span>
                </a>
              </div>

              <p id="follow-us" className="mt-7 text-base font-bold uppercase tracking-[0.2em] text-[#E3A008]">
                Follow us here
              </p>

              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1F3A66] bg-[#13294B] text-white transition-all hover:border-[#E3A008] hover:bg-[#E3A008] hover:text-[#111111]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Brand links */}
            <div>
              <ColumnHeading>Shakti Tools</ColumnHeading>
              <div className="mt-5">
                <LinkList links={brandLinks} />
              </div>
            </div>

            {/* Support */}
            <div className="lg:order-last">
              <ColumnHeading>Support</ColumnHeading>
              <div className="mt-5">
                <LinkList links={supportLinks} />
              </div>
            </div>

            {/* Shop */}
            <div className="col-span-2 lg:col-span-1">
              <ColumnHeading>Shop</ColumnHeading>
              <div className="mt-5 grid grid-cols-2 gap-x-6">
                <LinkList links={shopLinksLeft} />
                <LinkList links={shopLinksRight} />
              </div>
            </div>

          </div>
        </div>

        <div className="border-t border-[#1F3A66]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">

            <p className="text-sm text-white">
              © {new Date().getFullYear()} Shakti Tools &amp; Hardware Store®. All rights
              reserved.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-white">
              <span>Secure Payments</span>
              <span className="h-1 w-1 rounded-full bg-[#E3A008]" />
              <span>100% Genuine Products</span>
              <span className="h-1 w-1 rounded-full bg-[#E3A008]" />
              <span>Fast Delivery</span>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}
