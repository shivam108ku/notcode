import type { Metadata } from "next";
import Link from "next/link";
import { Timer } from "lucide-react";
import { getAllRecipes } from "@/lib/recipes";
import RecipeGrid from "@/components/RecipeGrid";
import SearchBar from "@/components/SearchBar";

export const revalidate = 10;

export const metadata: Metadata = {
  title: "All Recipes",
  description:
    "Browse every tested recipe from NotCode Kitchen—from 30-minute weeknight pastas and comforting soups to bakery-style cookies.",
  alternates: {
    canonical: "https://notcode.com/recipes",
  },
};

const RECIPE_FILTERS = [
  { label: "All", value: "" },
  { label: "Dinners", value: "dinners" },
  { label: "Pasta", value: "pasta" },
  { label: "Soups", value: "soups" },
  { label: "Breakfast", value: "breakfast" },
  { label: "Baking", value: "baking" },
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Kitchen Tips", value: "kitchen-tips" },
];

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; maxTime?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = params.category || "";
  const activeTag = params.tag || "";
  const maxTime = params.maxTime ? Number(params.maxTime) : undefined;

  const recipes = await getAllRecipes({
    category: activeCategory || undefined,
    tag: activeTag || undefined,
    maxTime: Number.isFinite(maxTime) ? maxTime : undefined,
  });

  const isUnder30 = maxTime === 30;

  return (
    <div className="pb-10">
      <div className="border-b border-border-warm bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Recipe Index
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            All Tested Recipes
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Simple recipes, made special, for real home cooks. Filter by course, dietary style, or recipes ready in 30 minutes or less.
          </p>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {RECIPE_FILTERS.map((item) => {
                const isActive =
                  activeCategory.toLowerCase() === item.value.toLowerCase();
                const href = item.value
                  ? `/recipes?category=${item.value}${isUnder30 ? "&maxTime=30" : ""}`
                  : isUnder30
                  ? "/recipes?maxTime=30"
                  : "/recipes";

                return (
                  <Link
                    key={item.label}
                    href={href}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "bg-forest text-white"
                        : "border border-border-warm bg-cream text-ink hover:border-forest"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href={
                  isUnder30
                    ? activeCategory
                      ? `/recipes?category=${activeCategory}`
                      : "/recipes"
                    : activeCategory
                    ? `/recipes?category=${activeCategory}&maxTime=30`
                    : "/recipes?maxTime=30"
                }
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  isUnder30
                    ? "bg-mustard text-ink"
                    : "border border-forest/30 bg-sage/35 text-forest hover:bg-sage/60"
                }`}
              >
                <Timer className="h-3.5 w-3.5" />
                <span>30 Minutes or Less</span>
              </Link>
            </div>

            <div className="w-full max-w-sm">
              <SearchBar />
            </div>
          </div>
        </div>
      </div>

      <RecipeGrid
        recipes={recipes}
        emptyMessage="No recipes matched those filters yet. Try clearing a filter or seed MongoDB with starter recipes."
      />
    </div>
  );
}
