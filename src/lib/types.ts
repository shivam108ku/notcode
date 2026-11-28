export interface Ingredient {
  qty: number;
  unit: string;
  name: string;
}

export interface RecipeDTO {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  imageDriveId: string;
  imageUrl: string;
  rating?: number | null;
  reviewCount?: number;
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SubscriberDTO {
  _id?: string;
  email: string;
  subscribedAt: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}
