import type { Metadata } from "next";
import Link from "next/link";
import NewsletterBox from "@/components/NewsletterBox";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet NotCode Kitchen—an independent food publication sharing tested, approachable recipes for real home cooks around the world.",
  alternates: {
    canonical: "https://notcode.com/about",
  },
};

const CONTRIBUTORS = [
  {
    name: "Clara Bennett",
    role: "Editorial Director & Weeknight Cook",
    bio: "Develops fast pantry pastas, skillet dinners, and Sunday brunch bakes designed for real weekday schedules.",
  },
  {
    name: "Priya Nair",
    role: "Senior Recipe Developer",
    bio: "Specializes in layered spice blends, one-pot curries, and vibrant vegetable-forward family meals.",
  },
  {
    name: "Mateo Alvarez",
    role: "Baking & Pastry Editor",
    bio: "Tests brown-butter cookies, bar cookies, and no-fuss weekend baking projects for home ovens.",
  },
  {
    name: "Hannah Lindqvist",
    role: "Technique & Kitchen Guides",
    bio: "Breaks down foundational roasting, mashing, and prep methods so everyday sides turn out crisp and reliable.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-10">
      <section className="border-b border-border-warm bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            About NotCode Kitchen
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink/90 sm:text-lg">
            NotCode Kitchen is an independent culinary publication built for home cooks who want food that tastes memorable without needing specialty equipment, hard-to-find ingredients, or a sink full of dishes.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Every recipe we publish is written with clear measurements, honest prep and cook times, and practical step-by-step instructions. Whether you are putting dinner on the table in 25 minutes or baking a pan of cookies on Sunday afternoon, our goal is to make your kitchen feel calm, capable, and inviting.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h2 className="font-serif text-[28px] font-bold text-ink">
          Our Editorial Contributors
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CONTRIBUTORS.map((person) => (
            <div
              key={person.name}
              className="rounded-[12px] border border-border-warm bg-white p-6"
            >
              <h3 className="font-serif text-xl font-bold text-ink">
                {person.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                {person.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto max-w-4xl px-4 pb-6 sm:px-6"
      >
        <div className="rounded-[12px] border border-border-warm bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Get in Touch
          </p>
          <h2 className="mt-1 font-serif text-[28px] font-bold text-ink">
            Questions, Feedback, or Recipe Requests
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Have a dish you would love to see tested in NotCode Kitchen or noticed a helpful substitution? Subscribe to{" "}
            <Link href="/newsletter" className="font-semibold text-forest underline">
              The NotCode Daily
            </Link>{" "}
            or browse our latest recipes in the{" "}
            <Link href="/recipes" className="font-semibold text-forest underline">
              Recipe Index
            </Link>
            .
          </p>
        </div>
      </section>

      <NewsletterBox />
    </div>
  );
}
