import { connectDB } from "@/lib/mongodb";
import Recipe from "@/models/Recipe";
import type { RecipeDTO } from "@/lib/types";

function serializeRecipe(doc: Record<string, unknown>): RecipeDTO {
  return {
    _id: doc._id ? String(doc._id) : undefined,
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    excerpt: String(doc.excerpt ?? ""),
    category: String(doc.category ?? "Recipes"),
    author: String(doc.author ?? "NotCode Kitchen"),
    date: String(doc.date ?? ""),
    imageDriveId: String(doc.imageDriveId ?? ""),
    imageUrl: String(doc.imageUrl ?? ""),
    rating: typeof doc.rating === "number" ? doc.rating : null,
    reviewCount: typeof doc.reviewCount === "number" ? doc.reviewCount : 0,
    prepTime: Number(doc.prepTime ?? 0),
    cookTime: Number(doc.cookTime ?? 0),
    servings: Number(doc.servings ?? 4),
    ingredients: Array.isArray(doc.ingredients)
      ? doc.ingredients.map((item) => {
          const ing = item as Record<string, unknown>;
          return {
            qty: Number(ing.qty ?? 0),
            unit: String(ing.unit ?? ""),
            name: String(ing.name ?? ""),
          };
        })
      : [],
    steps: Array.isArray(doc.steps) ? doc.steps.map(String) : [],
    tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
    featured: Boolean(doc.featured),
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : undefined,
  };
}

export async function getAllRecipes(options?: {
  category?: string;
  tag?: string;
  maxTime?: number;
  limit?: number;
}): Promise<RecipeDTO[]> {
  const conn = await connectDB();
  if (!conn) return [];

  const filter: Record<string, unknown> = {};

  if (options?.category) {
    const normalized = options.category.trim().toLowerCase();
    filter.$or = [
      { category: { $regex: new RegExp(`^${escapeRegex(normalized)}$`, "i") } },
      { tags: { $in: [normalized, normalized.replace(/-/g, " ")] } },
    ];
  }

  if (options?.tag) {
    const tagNorm = options.tag.trim().toLowerCase();
    filter.tags = { $in: [tagNorm] };
  }

  if (options?.maxTime && options.maxTime > 0) {
    filter.$expr = {
      $lte: [{ $add: ["$prepTime", "$cookTime"] }, options.maxTime],
    };
  }

  const query = Recipe.find(filter).sort({ createdAt: -1 }).lean();
  if (options?.limit) {
    query.limit(options.limit);
  }

  const docs = await query.exec();
  return docs.map((doc) => serializeRecipe(doc as Record<string, unknown>));
}

export async function getRecipeBySlug(slug: string): Promise<RecipeDTO | null> {
  const conn = await connectDB();
  if (!conn) return null;

  const doc = await Recipe.findOne({ slug }).lean().exec();
  if (!doc) return null;
  return serializeRecipe(doc as Record<string, unknown>);
}

export async function getRelatedRecipes(
  currentSlug: string,
  category: string,
  limit = 3
): Promise<RecipeDTO[]> {
  const conn = await connectDB();
  if (!conn) return [];

  const primary = await Recipe.find({
    slug: { $ne: currentSlug },
    category: { $regex: new RegExp(`^${escapeRegex(category)}$`, "i") },
  })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean()
    .exec();

  if (primary.length >= limit) {
    return primary.map((d) => serializeRecipe(d as Record<string, unknown>));
  }

  const existingSlugs = [
    currentSlug,
    ...primary.map((d) => String((d as Record<string, unknown>).slug)),
  ];

  const fallback = await Recipe.find({
    slug: { $nin: existingSlugs },
  })
    .sort({ createdAt: -1 })
    .limit(limit - primary.length)
    .lean()
    .exec();

  return [...primary, ...fallback].map((d) =>
    serializeRecipe(d as Record<string, unknown>)
  );
}

export async function searchRecipes(params: {
  q?: string;
  category?: string;
  maxTime?: number;
}): Promise<RecipeDTO[]> {
  const conn = await connectDB();
  if (!conn) return [];

  const conditions: Record<string, unknown>[] = [];

  if (params.q && params.q.trim()) {
    const q = params.q.trim();
    const regex = new RegExp(escapeRegex(q), "i");
    conditions.push({
      $or: [
        { title: regex },
        { excerpt: regex },
        { category: regex },
        { tags: regex },
        { "ingredients.name": regex },
      ],
    });
  }

  if (params.category && params.category.trim() && params.category !== "all") {
    const cat = params.category.trim().toLowerCase();
    conditions.push({
      $or: [
        { category: { $regex: new RegExp(`^${escapeRegex(cat)}$`, "i") } },
        { tags: { $in: [cat] } },
      ],
    });
  }

  if (params.maxTime && params.maxTime > 0) {
    conditions.push({
      $expr: {
        $lte: [{ $add: ["$prepTime", "$cookTime"] }, params.maxTime],
      },
    });
  }

  const filter = conditions.length > 0 ? { $and: conditions } : {};
  const docs = await Recipe.find(filter).sort({ createdAt: -1 }).lean().exec();
  return docs.map((d) => serializeRecipe(d as Record<string, unknown>));
}

export async function getAllRecipeSlugs(): Promise<string[]> {
  const conn = await connectDB();
  if (!conn) return [];

  const docs = await Recipe.find({}, { slug: 1, _id: 0 }).lean().exec();
  return docs.map((d) => String((d as Record<string, unknown>).slug));
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
