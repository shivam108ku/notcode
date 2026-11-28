import mongoose, { Schema, Model } from "mongoose";
import type { RecipeDTO } from "@/lib/types";

const IngredientSchema = new Schema(
  {
    qty: { type: Number, required: true },
    unit: { type: String, default: "" },
    name: { type: String, required: true },
  },
  { _id: false }
);

const RecipeSchema = new Schema(
  {
    slug: { type: String, unique: true, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    imageDriveId: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    rating: { type: Number, default: null },
    reviewCount: { type: Number, default: 0 },
    prepTime: { type: Number, required: true },
    cookTime: { type: Number, required: true },
    servings: { type: Number, required: true },
    ingredients: { type: [IngredientSchema], default: [] },
    steps: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

RecipeSchema.index({
  title: "text",
  excerpt: "text",
  category: "text",
  tags: "text",
  "ingredients.name": "text",
});

const Recipe: Model<RecipeDTO> =
  (mongoose.models.Recipe as Model<RecipeDTO>) ||
  mongoose.model<RecipeDTO>("Recipe", RecipeSchema);

export default Recipe;
