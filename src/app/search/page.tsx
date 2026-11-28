import type { Metadata } from "next";
import Link from "next/link";
import { Timer } from "lucide-react";
import { searchRecipes } from "@/lib/recipes";
import RecipeGrid from "@/components/RecipeGrid";
import SearchBar from "@/components/SearchBar";
import { POPULAR_SEARCHES } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search Recipes",
  description:
    "Search NotCode Kitchen recipes by dish title, ingredient, category, or under-30-minute cook time.",
  alternates: {
    canonical: "https://notcode.com/search",
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; maxTime?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() || "";
  const category = params.category?.trim() || "";
  const maxTime = params.maxTime ? Number(params.maxTime) : undefined;

  const recipes = await searchRecipes({
    q,
    category,
    maxTime: Number.isFinite(maxTime) ? maxTime : undefined,
  });

  const isUnder30 = maxTime === 30;

  return (
    <div className="pb-12">
      <div className="border-b border-border-warm bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Search the Archive
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            {q ? `Results for "${q}"` : "Find Your Next Recipe"}
          </h1>

          <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-center">
            <div className="w-full max-w-xl">
              <SearchBar initialQuery={q} />
            </div>

            <Link
              href={
                isUnder30
                  ? `/search${q ? `?q=${encodeURIComponent(q)}` : ""}`
                  : `/search?${q ? `q=${encodeURIComponent(q)}&` : ""}maxTime=30`
              }
              className={`inline-flex w-fit items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                isUnder30
                  ? "bg-mustard text-ink"
                  : "border border-border-warm bg-cream text-ink hover:border-forest"
              }`}
            >
              <Timer className="h-4 w-4" />
              <span>Under 30 Minutes</span>
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Try:
            </span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-border-warm bg-cream px-3 py-1 text-xs font-medium text-ink transition hover:border-forest"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <RecipeGrid
        subtitle={`${recipes.length} ${recipes.length === 1 ? "recipe" : "recipes"} found`}
        recipes={recipes}
        emptyMessage="No recipes matched your search. Try searching by ingredient like 'garlic', 'sausage', or 'potatoes'."
      />
    </div>
  );
}
