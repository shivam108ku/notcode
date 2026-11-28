import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { RecipeDTO } from "@/lib/types";
import RecipeImage from "@/components/RecipeImage";
import AuthorByline from "@/components/AuthorByline";

interface HeroProps {
  recipe: RecipeDTO | null;
}

export default function Hero({ recipe }: HeroProps) {
  if (!recipe) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="rounded-[12px] border border-border-warm bg-white p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Featured Recipe
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            Welcome to NotCode Kitchen
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted">
            Connect your MongoDB Atlas URI in <code className="rounded bg-cream px-1.5 py-0.5 text-sm">.env.local</code> and run{" "}
            <code className="rounded bg-cream px-1.5 py-0.5 text-sm">pnpm dlx tsx scripts/seed.ts</code> to load all 12 starter recipes.
          </p>
        </div>
      </section>
    );
  }

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <section aria-labelledby="hero-recipe-title" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-border-warm bg-white lg:grid-cols-12">
        {/* Big Image Left */}
        <Link
          href={`/recipes/${recipe.slug}`}
          className="group relative block aspect-[16/10] overflow-hidden lg:col-span-7"
        >
          <RecipeImage
            src={recipe.imageUrl}
            driveId={recipe.imageDriveId}
            alt={recipe.title}
            width={1600}
            height={1000}
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-mustard px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-xs">
            Featured Tonight
          </span>
        </Link>

        {/* Title + Excerpt Right */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              {recipe.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Clock className="h-3.5 w-3.5" />
              {totalTime} min
            </span>
          </div>

          <h1
            id="hero-recipe-title"
            className="mt-3 font-serif text-[32px] font-bold leading-[1.14] text-ink md:text-[40px]"
          >
            <Link
              href={`/recipes/${recipe.slug}`}
              className="transition hover:text-forest"
            >
              {recipe.title}
            </Link>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted">
            {recipe.excerpt}
          </p>

          <div className="mt-6">
            <AuthorByline author={recipe.author} date={recipe.date} />
          </div>

          <div className="mt-7">
            <Link
              href={`/recipes/${recipe.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest/90"
            >
              <span>Make This Tonight</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
