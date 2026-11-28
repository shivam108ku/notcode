"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Search, X, ChevronDown, ArrowRight } from "lucide-react";
import {
  PRIMARY_NAV_ITEMS,
  POPULAR_SEARCHES,
  SITE_CONFIG,
} from "@/lib/siteConfig";
import MegaMenu from "@/components/MegaMenu";
import SearchBar from "@/components/SearchBar";

export default function Header() {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOverlayOpen(false);
        setMegaOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (overlayOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [overlayOpen]);

  return (
    <>
      {/* Top Promo Bar */}
      <div className="bg-mustard px-4 py-2 text-center text-xs font-semibold tracking-wide text-ink sm:text-sm">
        <Link
          href="/newsletter"
          className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
        >
          <span>Get our free Weekly Meal Plan</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-border-warm bg-white">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:py-4">
          {/* Left: Hamburger + Mobile Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={overlayOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-cream focus:outline-none focus:ring-2 focus:ring-forest"
            >
              <Menu className="h-6 w-6" />
            </button>

            <Link href="/" className="flex flex-col lg:hidden">
              <span className="font-serif text-2xl font-bold leading-none tracking-tight text-ink">
                {SITE_CONFIG.shortTitle}
              </span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-forest">
                {SITE_CONFIG.subtitle}
              </span>
            </Link>
          </div>

          {/* Center: Desktop Magazine Logo */}
          <Link
            href="/"
            className="hidden flex-col items-center text-center lg:flex"
          >
            <span className="font-serif text-3xl font-bold leading-none tracking-tight text-ink">
              {SITE_CONFIG.shortTitle}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-forest">
              {SITE_CONFIG.subtitle}
            </span>
          </Link>

          {/* Right: Search Icon & Newsletter Link */}
          <div className="flex items-center gap-3">
            <Link
              href="/newsletter"
              className="hidden rounded-full border border-border-warm bg-cream px-3.5 py-1.5 text-xs font-semibold text-forest transition hover:border-forest sm:inline-flex"
            >
              Newsletter
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search bar"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-cream focus:outline-none focus:ring-2 focus:ring-forest"
            >
              {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Quick Search Drawer */}
        {searchOpen && (
          <div className="border-t border-border-warm bg-cream px-4 py-3 sm:px-6">
            <div className="mx-auto max-w-2xl">
              <SearchBar onNavigate={() => setSearchOpen(false)} />
            </div>
          </div>
        )}

        {/* Desktop Secondary Nav + MegaMenu */}
        <nav
          aria-label="Primary navigation"
          className="relative hidden border-t border-border-warm bg-white lg:block"
          onMouseLeave={() => setMegaOpen(false)}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-6">
            {PRIMARY_NAV_ITEMS.map((item) =>
              item.hasMegaMenu ? (
                <div
                  key={item.label}
                  onMouseEnter={() => setMegaOpen(true)}
                  className="py-3"
                >
                  <Link
                    href={item.href}
                    onFocus={() => setMegaOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:text-forest"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className="py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:text-forest"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
          <MegaMenu isOpen={megaOpen} onClose={() => setMegaOpen(false)} />
        </nav>
      </header>

      {/* Full-Screen Overlay Menu */}
      {overlayOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-cream text-ink"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen site navigation"
        >
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-border-warm px-4 py-4 sm:px-6">
            <Link
              href="/"
              onClick={() => setOverlayOpen(false)}
              className="flex flex-col"
            >
              <span className="font-serif text-2xl font-bold leading-none text-ink">
                {SITE_CONFIG.shortTitle}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-forest">
                {SITE_CONFIG.subtitle}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOverlayOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-ink transition hover:border-forest"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-10 px-4 py-8 sm:px-6 md:grid-cols-12 md:py-12">
            {/* Left Column: Primary Nav Links */}
            <div className="md:col-span-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                Explore NotCode Kitchen
              </p>
              <ul className="space-y-3">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOverlayOpen(false)}
                      className="inline-block font-serif text-2xl font-bold text-ink transition hover:text-forest sm:text-3xl"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/newsletter"
                    onClick={() => setOverlayOpen(false)}
                    className="inline-block font-serif text-2xl font-bold text-forest transition hover:underline sm:text-3xl"
                  >
                    The NotCode Daily
                  </Link>
                </li>
              </ul>

              <p className="mt-8 max-w-md text-sm text-muted">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            {/* Right Column: Search Bar + Popular Searches */}
            <div className="md:col-span-6">
              <div className="rounded-[12px] border border-border-warm bg-white p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Search Our Kitchen
                </p>
                <SearchBar onNavigate={() => setOverlayOpen(false)} />

                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <Link
                        key={term}
                        href={`/search?q=${encodeURIComponent(term)}`}
                        onClick={() => setOverlayOpen(false)}
                        className="rounded-full border border-border-warm bg-cream px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-forest hover:bg-sage/40"
                      >
                        {term}
                      </Link>
                    ))}
                    <Link
                      href="/recipes?maxTime=30"
                      onClick={() => setOverlayOpen(false)}
                      className="rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-forest/90"
                    >
                      30 Minutes or Less
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
