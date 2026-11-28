"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";
import NewsletterBox from "@/components/NewsletterBox";

type LegalDoc = "privacy" | "terms" | null;

export default function Footer() {
  const [activeLegal, setActiveLegal] = useState<LegalDoc>(null);

  const configuredSocials = [
    { key: "Instagram", href: SITE_CONFIG.socialLinks.instagram },
    { key: "Pinterest", href: SITE_CONFIG.socialLinks.pinterest },
    { key: "YouTube", href: SITE_CONFIG.socialLinks.youtube },
    { key: "X", href: SITE_CONFIG.socialLinks.x },
  ].filter((item) => Boolean(item.href));

  return (
    <>
      <footer className="bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
            {/* Column 1: Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-flex flex-col">
                <span className="font-serif text-2xl font-bold leading-none text-white">
                  {SITE_CONFIG.shortTitle}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-peach">
                  {SITE_CONFIG.subtitle}
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                {SITE_CONFIG.tagline}
              </p>

              {configuredSocials.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white transition hover:border-cta hover:text-cta"
                    >
                      {social.key}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Column 2: Recipes */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-peach">
                Recipes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/recipes" className="hover:text-cta hover:underline">
                    All Recipes
                  </Link>
                </li>
                <li>
                  <Link href="/category/chicken" className="hover:text-cta hover:underline">
                    Chicken
                  </Link>
                </li>
                <li>
                  <Link href="/category/pasta" className="hover:text-cta hover:underline">
                    Pasta
                  </Link>
                </li>
                <li>
                  <Link href="/category/soups" className="hover:text-cta hover:underline">
                    Soups
                  </Link>
                </li>
                <li>
                  <Link href="/category/desserts" className="hover:text-cta hover:underline">
                    Desserts &amp; Baking
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Explore */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-peach">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/category/meal-plans" className="hover:text-cta hover:underline">
                    Meal Plans
                  </Link>
                </li>
                <li>
                  <Link href="/category/kitchen-tips" className="hover:text-cta hover:underline">
                    Kitchen Tips &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link href="/recipes?maxTime=30" className="hover:text-cta hover:underline">
                    30 Minutes or Less
                  </Link>
                </li>
                <li>
                  <Link href="/category/vegetarian" className="hover:text-cta hover:underline">
                    Vegetarian Favorites
                  </Link>
                </li>
                <li>
                  <Link href="/search" className="hover:text-cta hover:underline">
                    Search Recipes
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Company */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-peach">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <Link href="/about" className="hover:text-cta hover:underline">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#contact" className="hover:text-cta hover:underline">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/newsletter" className="hover:text-cta hover:underline">
                    The NotCode Daily
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegal("privacy")}
                    className="text-left hover:text-cta hover:underline"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveLegal("terms")}
                    className="text-left hover:text-cta hover:underline"
                  >
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 5: Newsletter */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-peach">
                Newsletter
              </h3>
              <p className="mt-4 mb-3 text-sm text-white/80">
                Fresh weeknight recipes and kitchen notes sent once a week.
              </p>
              <NewsletterBox variant="compact" />
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
            <p>© 2026 NotCode Kitchen — notcode.com</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveLegal("privacy")}
                className="hover:text-white hover:underline"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveLegal("terms")}
                className="hover:text-white hover:underline"
              >
                Terms of Use
              </button>
              <span>Made for home cooks, worldwide.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy / Terms Modal */}
      {activeLegal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[12px] border border-border-warm bg-white p-6 text-ink shadow-xl">
            <div className="flex items-center justify-between border-b border-border-warm pb-3">
              <h2 id="legal-dialog-title" className="font-serif text-2xl font-bold">
                {activeLegal === "privacy" ? "Privacy Policy" : "Terms of Use"}
              </h2>
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                aria-label="Close dialog"
                className="rounded-full p-1.5 text-muted hover:bg-cream hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeLegal === "privacy" ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/90">
                <p>
                  NotCode Kitchen (notcode.com) does not require user accounts, logins, or passwords to browse recipes.
                </p>
                <p>
                  When you subscribe to The NotCode Daily newsletter, we store only your email address and subscription timestamp in our database solely to send recipe updates. We never sell or share subscriber emails with third parties.
                </p>
                <p>
                  To request removal of your email address at any time, reach out via the contact details on our About page.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/90">
                <p>
                  All recipes, editorial notes, and guides published on NotCode Kitchen are provided free for personal, non-commercial home cooking.
                </p>
                <p>
                  Please verify ingredient allergens and cooking temperatures based on your equipment and dietary needs. Commercial republication without permission is prohibited.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLegal(null)}
                className="rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white hover:bg-forest/90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
