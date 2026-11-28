import type { Metadata } from "next";
import Link from "next/link";
import { getAllRecipes } from "@/lib/recipes";
import { CATEGORY_LABELS } from "@/lib/siteConfig";
import RecipeGrid from "@/components/RecipeGrid";

export const revalidate = 10;

function formatSlugTitle(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.toLowerCase();
  const info = CATEGORY_LABELS[key];
  const title = info?.title || formatSlugTitle(slug);
  const description =
    info?.description ||
    `Browse ${title} recipes and kitchen guides from NotCode Kitchen.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://notcode.com/category/${slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = slug.toLowerCase();
  const info = CATEGORY_LABELS[key];
  const title = info?.title || formatSlugTitle(slug);
  const description =
    info?.description ||
    `Tested ${title.toLowerCase()} recipes crafted for everyday home cooks.`;

  const recipes = await getAllRecipes({ category: slug });

  return (
    <div className="pb-10">
      <div className="border-b border-border-warm bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-forest"
          >
            <Link href="/recipes" className="hover:underline">
              RECIPES
            </Link>{" "}
            <span className="text-muted">/</span>{" "}
            <span>{title.toUpperCase()}</span>
          </nav>

          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted">{description}</p>
        </div>
      </div>

      <RecipeGrid
        recipes={recipes}
        emptyMessage={`No recipes filed under "${title}" yet. Explore all recipes to discover what's cooking.`}
      />
    </div>
  );
}
