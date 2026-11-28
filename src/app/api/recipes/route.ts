import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { getAllRecipes } from "@/lib/recipes";
import Recipe from "@/models/Recipe";
import { buildDriveImageUrl } from "@/lib/drive";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const tag = searchParams.get("tag") || undefined;
  const maxTimeParam = searchParams.get("maxTime");
  const limitParam = searchParams.get("limit");

  const maxTime = maxTimeParam ? Number(maxTimeParam) : undefined;
  const limit = limitParam ? Number(limitParam) : undefined;

  try {
    const recipes = await getAllRecipes({
      category,
      tag,
      maxTime: Number.isFinite(maxTime) ? maxTime : undefined,
      limit: Number.isFinite(limit) ? limit : undefined,
    });
    return NextResponse.json({ recipes, count: recipes.length });
  } catch (error) {
    console.error("[GET /api/recipes]", error);
    return NextResponse.json(
      { error: "Failed to load recipes from MongoDB." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "Database not configured. Set MONGODB_URI in environment." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const {
      slug,
      title,
      excerpt,
      category,
      author,
      date,
      imageDriveId,
      prepTime,
      cookTime,
      servings,
      ingredients,
      steps,
      tags,
      featured,
      rating,
      reviewCount,
    } = body;

    if (!slug || !title || !excerpt || !category) {
      return NextResponse.json(
        { error: "Missing required fields: slug, title, excerpt, category." },
        { status: 400 }
      );
    }

    const cleanSlug = String(slug)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");

    const cleanDriveId = String(imageDriveId || "").trim();
    const imageUrl =
      body.imageUrl || (cleanDriveId ? buildDriveImageUrl(cleanDriveId) : "");

    const cleanTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean)
      : [];

    const created = await Recipe.findOneAndUpdate(
      { slug: cleanSlug },
      {
        slug: cleanSlug,
        title: String(title).trim(),
        excerpt: String(excerpt).trim(),
        category: String(category).trim(),
        author: String(author || "NotCode Kitchen").trim(),
        date:
          date ||
          new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        imageDriveId: cleanDriveId,
        imageUrl,
        rating: typeof rating === "number" ? rating : null,
        reviewCount: typeof reviewCount === "number" ? reviewCount : 0,
        prepTime: Number(prepTime ?? 15),
        cookTime: Number(cookTime ?? 20),
        servings: Number(servings ?? 4),
        ingredients: Array.isArray(ingredients) ? ingredients : [],
        steps: Array.isArray(steps) ? steps.map(String) : [],
        tags: cleanTags,
        featured: Boolean(featured),
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Revalidate all affected routes immediately so the new post appears live right away
    revalidatePath("/");
    revalidatePath("/recipes");
    revalidatePath(`/recipes/${cleanSlug}`);
    const categorySlug = String(category).trim().toLowerCase().replace(/\s+/g, "-");
    revalidatePath(`/category/${categorySlug}`);
    for (const tagSlug of cleanTags) {
      revalidatePath(`/category/${tagSlug}`);
    }

    return NextResponse.json(
      {
        recipe: created,
        url: `/recipes/${cleanSlug}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/recipes]", error);
    return NextResponse.json(
      { error: "Failed to save recipe." },
      { status: 500 }
    );
  }
}
