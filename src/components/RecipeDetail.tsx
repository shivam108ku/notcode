"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, Printer, Clock, Users, ChevronRight, Check } from "lucide-react";
import type { RecipeDTO } from "@/lib/types";
import RecipeImage from "@/components/RecipeImage";
import AuthorByline from "@/components/AuthorByline";
import RatingStars from "@/components/RatingStars";
import RecipeGrid from "@/components/RecipeGrid";

interface RecipeDetailProps {
  recipe: RecipeDTO;
  relatedRecipes: RecipeDTO[];
}

function formatQuantity(qty: number, multiplier: number): string {
  const scaled = qty * multiplier;
  if (Number.isInteger(scaled)) return String(scaled);

  const whole = Math.floor(scaled);
  const frac = scaled - whole;
  const fractions: Array<[number, string]> = [
    [0.25, "¼"],
    [0.33, "⅓"],
    [0.5, "½"],
    [0.66, "⅔"],
    [0.75, "¾"],
  ];

  for (const [val, symbol] of fractions) {
    if (Math.abs(frac - val) < 0.06) {
      return whole > 0 ? `${whole} ${symbol}` : symbol;
    }
  }
  return Number(scaled.toFixed(2)).toString();
}

export default function RecipeDetail({
  recipe,
  relatedRecipes,
}: RecipeDetailProps) {
  const [scale, setScale] = useState<1 | 2 | 4>(1);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});

  const totalTime = recipe.prepTime + recipe.cookTime;
  const scaledServings = recipe.servings * scale;
  const isTopRated = typeof recipe.rating === "number" && recipe.rating >= 4.5;
  const primarySubtag = recipe.tags?.[0] || recipe.category;

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <article className="pb-12">
      {/* Header & Breadcrumb */}
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest"
        >
          <Link href="/recipes" className="hover:underline">
            RECIPES
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-muted" />
          <Link
            href={`/category/${encodeURIComponent(recipe.category.toLowerCase().replace(/\s+/g, "-"))}`}
            className="hover:underline"
          >
            {recipe.category.toUpperCase()}
          </Link>
          {primarySubtag &&
            primarySubtag.toLowerCase() !== recipe.category.toLowerCase() && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-muted" />
                <span className="text-muted">
                  {primarySubtag.replace(/-/g, " ").toUpperCase()}
                </span>
              </>
            )}
        </nav>

        <h1 className="font-serif text-[32px] font-bold leading-[1.14] text-ink md:text-[40px]">
          {recipe.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {recipe.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-border-warm py-4">
          <div className="flex flex-wrap items-center gap-4">
            <AuthorByline author={recipe.author} date={recipe.date} prefix="By" />
            <RatingStars rating={recipe.rating} reviewCount={recipe.reviewCount} />
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5">
            <a
              href="#recipe-card"
              className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-forest/90"
            >
              <ArrowDown className="h-3.5 w-3.5" />
              <span>Jump to Recipe</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition hover:border-forest"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Recipe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Hero Photo */}
      <div className="mx-auto mt-6 max-w-5xl px-4 sm:px-6">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-border-warm bg-white">
          <RecipeImage
            src={recipe.imageUrl}
            driveId={recipe.imageDriveId}
            alt={recipe.title}
            width={1600}
            height={1000}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          {isTopRated && (
            <span className="absolute left-4 top-4 rounded-full bg-mustard px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ink shadow-sm">
              Top-Rated
            </span>
          )}
        </div>
      </div>

      {/* Main Content + Ingredients Sidebar */}
      <div
        id="recipe-card"
        className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12"
      >
        {/* Left: Timing Bar + Numbered Steps */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 rounded-[12px] border border-border-warm bg-white p-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Prep Time
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-serif text-lg font-bold text-ink">
                <Clock className="h-4 w-4 text-forest" />
                {recipe.prepTime} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Cook Time
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-ink">
                {recipe.cookTime} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Total Time
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-forest">
                {totalTime} min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Servings
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-serif text-lg font-bold text-ink">
                <Users className="h-4 w-4 text-forest" />
                {scaledServings}
              </p>
            </div>
          </div>

          <section aria-labelledby="instructions-heading" className="mt-8">
            <h2
              id="instructions-heading"
              className="font-serif text-[28px] font-bold text-ink"
            >
              Instructions
            </h2>
            <ol className="mt-5 space-y-5">
              {recipe.steps.map((step, index) => {
                const done = Boolean(checkedSteps[index]);
                return (
                  <li
                    key={index}
                    className={`rounded-[12px] border border-border-warm bg-white p-5 transition ${
                      done ? "opacity-65" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStep(index)}
                      className="flex w-full items-start gap-4 text-left"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                          done
                            ? "bg-sage text-forest"
                            : "bg-forest text-white"
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : index + 1}
                      </span>
                      <span
                        className={`text-base leading-relaxed text-ink ${
                          done ? "line-through" : ""
                        }`}
                      >
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {recipe.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Filed Under:
              </span>
              {recipe.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/category/${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border-warm bg-white px-3 py-1 text-xs font-medium text-forest transition hover:border-forest"
                >
                  {tag.replace(/-/g, " ")}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right: Sticky Ingredients Sidebar Card */}
        <aside className="lg:col-span-5">
          <div className="rounded-[12px] border border-border-warm bg-white p-6 lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-ink">
                  Ingredients
                </h2>
                <p className="text-xs text-muted">
                  Scaled for {scaledServings} servings
                </p>
              </div>

              {/* Servings Scaler (1x / 2x / 4x) */}
              <div
                className="no-print inline-flex rounded-full border border-border-warm bg-cream p-1"
                role="group"
                aria-label="Scale recipe servings"
              >
                {([1, 2, 4] as const).map((factor) => (
                  <button
                    key={factor}
                    type="button"
                    onClick={() => setScale(factor)}
                    className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                      scale === factor
                        ? "bg-forest text-white"
                        : "text-ink hover:text-forest"
                    }`}
                  >
                    {factor}x
                  </button>
                ))}
              </div>
            </div>

            <ul className="mt-4 divide-y divide-border-warm/60">
              {recipe.ingredients.map((item, idx) => {
                const checked = Boolean(checkedIngredients[idx]);
                return (
                  <li key={idx} className="py-2.5">
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleIngredient(idx)}
                        className="mt-1 h-4 w-4 rounded border-border-warm text-forest accent-forest"
                      />
                      <span className={checked ? "text-muted line-through" : "text-ink"}>
                        <strong className="font-semibold">
                          {formatQuantity(item.qty, scale)}
                          {item.unit ? ` ${item.unit}` : ""}
                        </strong>{" "}
                        {item.name}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>

      {/* Related Recipes */}
      {relatedRecipes.length > 0 && (
        <div className="mt-12 border-t border-border-warm pt-4">
          <RecipeGrid
            title="More From NotCode Kitchen"
            subtitle="Keep cooking with these complementary dishes."
            viewAllHref="/recipes"
            viewAllLabel="Browse All"
            recipes={relatedRecipes}
          />
        </div>
      )}
    </article>
  );
}
