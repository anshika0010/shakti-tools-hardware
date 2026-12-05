import Link from "next/link";
import { ChevronRight } from "lucide-react";

const LINK_CLASS = "text-primary transition-colors hover:text-primary-hover break-all";

// Text ke andar email aur website URL ko clickable link bana deta hai
function Linkify({ text }) {
  const parts = text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);

  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          {part}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className={LINK_CLASS}>
          {part}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }) {
  if (typeof block === "string") {
    return (
      <p>
        <Linkify text={block} />
      </p>
    );
  }

  if (block.h3) {
    return (
      <h3 className="pt-2 font-oxanium text-base font-bold text-text-primary">
        {block.h3}
      </h3>
    );
  }

  if (block.list) {
    return (
      <ul className="space-y-2 pl-5">
        {block.list.map((item) => (
          <li key={item} className="relative pl-3">
            <span className="absolute left-[-12px] top-[13px] h-1.5 w-1.5 rounded-full bg-primary" />
            <Linkify text={item} />
          </li>
        ))}
      </ul>
    );
  }

  if (block.defs) {
    return (
      <div className="space-y-4">
        {block.defs.map(([term, desc]) => (
          <p key={term}>
            <strong className="text-text-primary">{term}:</strong>{" "}
            <Linkify text={desc} />
          </p>
        ))}
      </div>
    );
  }

  return null;
}

export default function PolicyPage({ policy }) {
  const { breadcrumb, titleMain, titleAccent, updatedAt, sections } = policy;

  return (
    <main className="min-h-screen bg-background text-text-primary">
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2 font-oxanium text-xs uppercase tracking-[0.14em]">
            <Link href="/" className="text-primary transition-colors hover:text-primary-hover">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
            <span className="text-text-muted">{breadcrumb}</span>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8 lg:py-16">
        {/* Header */}
        <div className="mb-10 border-b border-border pb-10">
          <p className="mb-3 font-oxanium text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Shakti Tools &amp; Hardware Store®
          </p>

          <h1 className="font-bebas text-5xl uppercase leading-none tracking-wide text-text-primary sm:text-6xl lg:text-7xl">
            {titleMain}
            <span className="text-primary"> {titleAccent}</span>
          </h1>

          <p className="mt-5 font-oxanium text-sm text-text-muted">
            Updated at {updatedAt}
          </p>
        </div>

        {/* Content */}
        <article className="space-y-10 font-oxanium text-sm leading-8 text-text-secondary sm:text-[15px]">
          {sections.map((section, i) => (
            <section key={section.title || i}>
              {section.title && (
                <h2 className="mb-5 font-bebas text-3xl uppercase tracking-wide text-text-primary sm:text-4xl">
                  {section.title}
                </h2>
              )}
              <div className="space-y-5">
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </section>
    </main>
  );
}
