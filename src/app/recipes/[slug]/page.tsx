import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllRecipeSlugs,
  getRecipeBySlug,
  getRelatedRecipes,
} from "@/lib/recipes";
import { isConfiguredDriveImage } from "@/lib/drive";
import { SITE_CONFIG } from "@/lib/siteConfig";
import RecipeDetail from "@/components/RecipeDetail";

export const revalidate = 10;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllRecipeSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) {
    return {
      title: "Recipe Not Found",
      description: "The requested recipe could not be found on NotCode Kitchen.",
    };
  }

  const canonicalUrl = `https://notcode.com/recipes/${recipe.slug}`;
  const hasRealImage = isConfiguredDriveImage(
    recipe.imageUrl,
    recipe.imageDriveId
  );

  return {
    title: recipe.title,
    description: recipe.excerpt,
    keywords: recipe.tags,
    authors: [{ name: recipe.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      title: `${recipe.title} | ${SITE_CONFIG.name}`,
      description: recipe.excerpt,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: hasRealImage
        ? [{ url: recipe.imageUrl, width: 1600, height: 1000, alt: recipe.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${recipe.title} | ${SITE_CONFIG.name}`,
      description: recipe.excerpt,
      images: hasRealImage ? [recipe.imageUrl] : undefined,
    },
  };
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  const relatedRecipes = await getRelatedRecipes(recipe.slug, recipe.category, 3);
  const totalTime = recipe.prepTime + recipe.cookTime;
  const hasRealImage = isConfiguredDriveImage(
    recipe.imageUrl,
    recipe.imageDriveId
  );

  const recipeJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.excerpt,
    author: {
      "@type": "Person",
      name: recipe.author,
    },
    datePublished: recipe.date,
    prepTime: `PT${recipe.prepTime}M`,
    cookTime: `PT${recipe.cookTime}M`,
    totalTime: `PT${totalTime}M`,
    recipeYield: `${recipe.servings} servings`,
    recipeCategory: recipe.category,
    keywords: recipe.tags.join(", "),
    recipeIngredient: recipe.ingredients.map(
      (ing) => `${ing.qty}${ing.unit ? ` ${ing.unit}` : ""} ${ing.name}`
    ),
    recipeInstructions: recipe.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };

  if (hasRealImage) {
    recipeJsonLd.image = [recipe.imageUrl];
  }

  if (
    typeof recipe.rating === "number" &&
    recipe.rating > 0 &&
    typeof recipe.reviewCount === "number" &&
    recipe.reviewCount > 0
  ) {
    recipeJsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: recipe.rating,
      reviewCount: recipe.reviewCount,
    };
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: "https://notcode.com/",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <RecipeDetail recipe={recipe} relatedRecipes={relatedRecipes} />
    </>
  );
}
