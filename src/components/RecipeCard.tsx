import Link from "next/link";
import type { RecipeDTO } from "@/lib/types";
import RecipeImage from "@/components/RecipeImage";
import AuthorByline from "@/components/AuthorByline";

interface RecipeCardProps {
  recipe: RecipeDTO;
  eyebrow?: string;
}

export default function RecipeCard({ recipe, eyebrow }: RecipeCardProps) {
  const categoryLabel = (eyebrow || recipe.category || "RECIPES").toUpperCase();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-border-warm bg-white transition hover:shadow-md">
      <Link
        href={`/recipes/${recipe.slug}`}
        className="block aspect-[4/3] overflow-hidden rounded-t-[12px]"
      >
        <RecipeImage
          src={recipe.imageUrl}
          driveId={recipe.imageDriveId}
          alt={recipe.title}
          width={1200}
          height={900}
          className="transition duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
          {categoryLabel}
        </p>

        <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-ink">
          <Link
            href={`/recipes/${recipe.slug}`}
            className="transition group-hover:text-forest"
          >
            {recipe.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
          {recipe.excerpt}
        </p>

        <div className="mt-4 border-t border-border-warm pt-3.5">
          <AuthorByline author={recipe.author} date={recipe.date} />
        </div>
      </div>
    </article>
  );
}
