import type { Metadata } from "next";
import Link from "next/link";
import { getAllRecipes } from "@/lib/recipes";
import type { RecipeDTO } from "@/lib/types";
import Hero from "@/components/Hero";
import QuickFilterChips from "@/components/QuickFilterChips";
import RecipeGrid from "@/components/RecipeGrid";
import NewsletterBox from "@/components/NewsletterBox";
import RecipeImage from "@/components/RecipeImage";
import AuthorByline from "@/components/AuthorByline";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const revalidate = 10;

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Simple Recipes for Real Home Cooks`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "https://notcode.com/",
  },
};

function takeDistinct(
  source: RecipeDTO[],
  predicate: (r: RecipeDTO) => boolean,
  count: number,
  excludeSlugs: Set<string> = new Set()
): RecipeDTO[] {
  const preferred = source.filter(
    (r) => !excludeSlugs.has(r.slug) && predicate(r)
  );
  if (preferred.length >= count) {
    return preferred.slice(0, count);
  }
  const used = new Set([...excludeSlugs, ...preferred.map((r) => r.slug)]);
  const rest = source.filter((r) => !used.has(r.slug));
  return [...preferred, ...rest].slice(0, count);
}

export default async function HomePage() {
  const allRecipes = await getAllRecipes();

  const heroRecipe =
    allRecipes.find((r) => r.featured) ?? allRecipes[0] ?? null;

  const fastCount = allRecipes.filter(
    (r) => r.prepTime + r.cookTime <= 30
  ).length;

  const heroSlugSet = new Set(heroRecipe ? [heroRecipe.slug] : []);

  // 1. Dinners to Cook Tonight — 3 cards
  const dinners = takeDistinct(
    allRecipes,
    (r) =>
      r.category.toLowerCase() === "dinners" ||
      r.tags.includes("dinners") ||
      r.category.toLowerCase() === "soups",
    3,
    heroSlugSet
  );

  // 2. Our Newest Recipes — 6 cards (3 per row desktop, 1 mobile)
  const newestRecipes = allRecipes.slice(0, 6);

  // 3. Kitchen Tips & Guides — 3 cards
  const kitchenTips = takeDistinct(
    allRecipes,
    (r) =>
      r.category.toLowerCase() === "kitchen tips" ||
      r.tags.includes("kitchen-tips"),
    3
  );

  // 4. Most Popular This Week — numbered list 1-5 with small thumbs
  const popularRecipes = takeDistinct(
    allRecipes,
    (r) => r.tags.includes("popular"),
    5
  );

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: "https://notcode.com/",
    description: SITE_CONFIG.tagline,
    potentialAction: {
      "@type": "SearchAction",
      target: "https://notcode.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* 1. Hero / Featured */}
      <Hero recipe={heroRecipe} />

      {/* Differentiator: "30 Minutes or Less" Quick Filter Chip Row */}
      <QuickFilterChips fastCount={fastCount} />

      {/* 2. Dinners to Cook Tonight — 3 cards */}
      <RecipeGrid
        title="Dinners to Cook Tonight"
        subtitle="Approachable, crowd-pleasing suppers ready without the weeknight stress."
        viewAllHref="/category/dinners"
        viewAllLabel="All Dinners"
        recipes={dinners}
      />

      {/* 3. Our Newest Recipes — 6 cards */}
      <div className="bg-white/60 py-2">
        <RecipeGrid
          title="Our Newest Recipes"
          subtitle="Fresh from the NotCode test kitchen—tested for everyday ingredients and reliable results."
          viewAllHref="/recipes"
          viewAllLabel="All Recipes"
          recipes={newestRecipes}
        />
      </div>

      {/* 4. Kitchen Tips & Guides — 3 cards */}
      <RecipeGrid
        title="Kitchen Tips & Guides"
        subtitle="Technique primers, crispy-roasting secrets, and smart ways to make the most of leftovers."
        viewAllHref="/category/kitchen-tips"
        viewAllLabel="All Guides"
        recipes={kitchenTips}
        eyebrowOverride="KITCHEN TIPS"
      />

      {/* 5. Most Popular This Week — numbered list 1-5 with small thumbs */}
      <section
        aria-labelledby="popular-week-heading"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10"
      >
        <div className="rounded-[12px] border border-border-warm bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border-warm pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                Reader Favorites
              </p>
              <h2
                id="popular-week-heading"
                className="mt-1 font-serif text-[28px] font-bold text-ink"
              >
                Most Popular This Week
              </h2>
            </div>
            <Link
              href="/recipes"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-forest underline-offset-4 hover:underline"
            >
              Browse Full Index →
            </Link>
          </div>

          {popularRecipes.length === 0 ? (
            <p className="py-4 text-sm text-muted">
              Seed MongoDB to populate this week&apos;s most-cooked recipes.
            </p>
          ) : (
            <ol className="divide-y divide-border-warm">
              {popularRecipes.map((recipe, index) => (
                <li key={recipe.slug} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={`/recipes/${recipe.slug}`}
                    className="group flex items-center gap-4 sm:gap-6"
                  >
                    <span className="w-7 shrink-0 font-serif text-3xl font-bold text-mustard sm:w-9 sm:text-4xl">
                      {index + 1}
                    </span>

                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[12px] border border-border-warm sm:h-24 sm:w-32">
                      <RecipeImage
                        src={recipe.imageUrl}
                        driveId={recipe.imageDriveId}
                        alt={recipe.title}
                        width={400}
                        height={300}
                        compact
                        sizes="128px"
                        className="transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
                        {recipe.category}
                      </p>
                      <h3 className="mt-0.5 truncate font-serif text-lg font-bold text-ink transition group-hover:text-forest sm:text-xl">
                        {recipe.title}
                      </h3>
                      <div className="mt-1.5">
                        <AuthorByline author={recipe.author} date={recipe.date} />
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* 6. Newsletter Box */}
      <NewsletterBox />
    </>
  );
}
