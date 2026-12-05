import { Truck, Store, BadgePercent, Zap, ShieldCheck } from "lucide-react";

const OFFERS = [
  { icon: Truck, text: "Free Delivery Above ₹3000" },
  { icon: Store, text: "Trusted Store in Delhi Since 1973" },
  { icon: BadgePercent, text: "Flat 25% Off on All Categories" },
  { icon: Zap, text: "Fast Delivery" },
  { icon: ShieldCheck, text: "Secure Payment" },
];

function OfferList({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {OFFERS.map(({ icon: Icon, text }) => (
        <li
          key={text}
          className="flex items-center gap-2 whitespace-nowrap px-6 text-xs font-bold uppercase tracking-wider text-yellow-400 sm:text-sm"
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {text}
          <span className="ml-6 text-yellow-400/60" aria-hidden="true">
            ★
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function OfferStrip() {
  return (
    <section
      aria-label="Store offers"
      className="offer-strip overflow-hidden border-y border-yellow-400/30 bg-black py-2.5"
    >
      <div className="why-c2c-marquee flex w-max">
        <OfferList />
        <OfferList hidden />
      </div>
    </section>
  );
}
