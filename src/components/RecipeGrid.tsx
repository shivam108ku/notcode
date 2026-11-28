import Link from "next/link";
import type { RecipeDTO } from "@/lib/types";
import RecipeCard from "@/components/RecipeCard";

interface RecipeGridProps {
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  recipes: RecipeDTO[];
  eyebrowOverride?: string;
  emptyMessage?: string;
}

export default function RecipeGrid({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "See All",
  recipes,
  eyebrowOverride,
  emptyMessage = "No recipes matched your selection.",
}: RecipeGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      {(title || viewAllHref) && (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border-warm pb-4">
          <div>
            {title && (
              <h2 className="font-serif text-[28px] font-bold leading-tight text-ink">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-muted">{subtitle}</p>
            )}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-forest underline-offset-4 hover:underline"
            >
              {viewAllLabel} →
            </Link>
          )}
        </div>
      )}

      {recipes.length === 0 ? (
        <div className="rounded-[12px] border border-border-warm bg-white p-8 text-center text-sm text-muted">
          {emptyMessage}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.slug}
              recipe={recipe}
              eyebrow={eyebrowOverride}
            />
          ))}
        </div>
      )}
    </section>
  );
}
