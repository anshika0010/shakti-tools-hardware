"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ArrowRight, ChevronDown, ChevronRight, LayoutGrid, Loader2 } from "lucide-react";

import { getProductCategoryApi } from "@/redux/features/adProducts/adProductApi";

function createSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toArray(source) {
  if (Array.isArray(source)) return source;
  if (Array.isArray(source?.categories)) return source.categories;
  if (Array.isArray(source?.data)) return source.data;
  if (Array.isArray(source?.data?.categories)) return source.data.categories;
  return [];
}

function normalizeCategories(source) {
  return toArray(source)
    .filter(Boolean)
    .map((category, index) => {
      const name = category?.name || category?.title || category?.categoryName || "";
      const slug = category?.slug || createSlug(name);
      return { id: category?.id || category?._id || slug || index, name, slug };
    })
    .filter((category) => category.name && category.slug);
}

// Categories ek hi baar fetch hon, chahe header kitni baar render ho
let categoriesCache = null;
let categoriesPromise = null;

export default function CategoryDropdown({ active = false }) {
  // Homepage pehle se categories redux me laata hai, wo mil jaye to wahi use karo
  const reduxCategories = useSelector((state) => state.productAd?.productCateogry);

  const [categories, setCategories] = useState(() => categoriesCache || []);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  const fromRedux = normalizeCategories(reduxCategories);
  const list = fromRedux.length ? fromRedux : categories;

  const loadCategories = () => {
    if (fromRedux.length || categoriesCache) return;

    if (!categoriesPromise) {
      categoriesPromise = getProductCategoryApi()
        .then((response) => {
          categoriesCache = normalizeCategories(response);
          return categoriesCache;
        })
        .catch(() => {
          categoriesPromise = null;
          return [];
        });
    }

    setLoading(true);
    categoriesPromise.then((result) => {
      setCategories(result);
      setLoading(false);
    });
  };

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
    loadCategories();
  };

  // Thoda delay taaki mouse button se dropdown tak jaate waqt band na ho
  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onFocus={openMenu}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) closeMenu();
      }}
    >
      <Link
        href="/product-categories"
        aria-haspopup="true"
        aria-expanded={open}
        className={`relative flex items-center gap-1 whitespace-nowrap text-sm font-bold uppercase tracking-wide transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full ${active || open ? "text-primary after:w-full" : "text-text-primary after:w-0"
          }`}
      >
        Categories
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </Link>

      <div
        className={`absolute left-0 top-full z-50 pt-4 transition-all duration-300 ease-out ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
      >
        <div className="w-[620px] max-w-[92vw] overflow-hidden rounded-2xl border border-border bg-background shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
          {/* Header strip */}
          <div className="flex items-center justify-between bg-gradient-to-r from-primary/15 via-primary/5 to-transparent px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
                <LayoutGrid className="h-5 w-5" />
              </span>
              <div>
                <p className="text-lg font-extrabold leading-tight text-text-primary">
                  Shop by Category
                </p>
                <p className="text-sm text-text-muted">
                  Find exactly what you&apos;re looking for
                </p>
              </div>
            </div>
            {list.length > 0 && (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                {list.length} categories
              </span>
            )}
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3">
            {loading && !list.length ? (
              <div className="flex items-center justify-center gap-2 py-10 text-base text-text-muted">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading categories...
              </div>
            ) : list.length ? (
              <ul className="grid grid-cols-2 gap-1.5">
                {list.map((category, index) => (
                  <li
                    key={category.id}
                    className={`transition-all duration-300 ease-out ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                      }`}
                    style={{ transitionDelay: open ? `${Math.min(index, 12) * 25}ms` : "0ms" }}
                  >
                    <Link
                      href={`/product-categories/${encodeURIComponent(category.slug)}`}
                      onClick={() => setOpen(false)}
                      className="group/cat flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 text-base font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:bg-primary/10 hover:text-primary hover:shadow-sm"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-extrabold uppercase text-primary transition-all duration-200 group-hover/cat:scale-110 group-hover/cat:bg-primary group-hover/cat:text-primary-foreground">
                        {category.name.charAt(0)}
                      </span>
                      <span className="flex-1 truncate capitalize">{category.name}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 -translate-x-2 opacity-0 transition-all duration-200 group-hover/cat:translate-x-0 group-hover/cat:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-10 text-center text-base text-text-muted">
                No categories found.
              </p>
            )}
          </div>

          <Link
            href="/product-categories"
            onClick={() => setOpen(false)}
            className="group/all flex items-center justify-center gap-2 border-t border-border bg-surface px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View All Categories
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/all:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
