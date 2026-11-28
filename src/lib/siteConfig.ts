import type { NavItem } from "@/lib/types";

export const SITE_CONFIG = {
  name: "NotCode Kitchen",
  shortTitle: "NotCode",
  subtitle: "KITCHEN",
  domain: "notcode.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://notcode.com",
  tagline: "Simple recipes, made special, for real home cooks.",
  description:
    "NotCode Kitchen brings thoughtful, approachable recipes, weeknight dinners, baking projects, and practical kitchen guides for real home cooks.",
  // Only populate social URLs with verified accounts you own.
  socialLinks: {
    instagram: "",
    pinterest: "",
    youtube: "",
    x: "",
  },
};

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Recipes", href: "/recipes", hasMegaMenu: true },
  { label: "Dinners", href: "/category/dinners" },
  { label: "Breakfast", href: "/category/breakfast" },
  { label: "Baking", href: "/category/baking" },
  { label: "Vegetarian", href: "/category/vegetarian" },
  { label: "Kitchen Tips", href: "/category/kitchen-tips" },
  { label: "Meal Plans", href: "/category/meal-plans" },
  { label: "About", href: "/about" },
];

export const MEGA_MENU_COLUMNS = [
  {
    heading: "By Main Ingredient",
    items: [
      {
        label: "Chicken",
        href: "/category/chicken",
        subtitle: "Weeknight curries & skillet suppers",
        badge: "CH",
        accent: "bg-peach/50 text-ink",
      },
      {
        label: "Pasta",
        href: "/category/pasta",
        subtitle: "Silky sauces & baked noodles",
        badge: "PA",
        accent: "bg-mustard/30 text-ink",
      },
      {
        label: "Soups",
        href: "/category/soups",
        subtitle: "One-pot broths & comforting bowls",
        badge: "SO",
        accent: "bg-sage/60 text-forest",
      },
    ],
  },
  {
    heading: "Meals & Courses",
    items: [
      {
        label: "Salads",
        href: "/category/salads",
        subtitle: "Crisp seasonal greens & grain bowls",
        badge: "SA",
        accent: "bg-sage/60 text-forest",
      },
      {
        label: "Desserts",
        href: "/category/desserts",
        subtitle: "Cookies, bars & sweet finishes",
        badge: "DE",
        accent: "bg-peach/50 text-ink",
      },
      {
        label: "Breakfast",
        href: "/category/breakfast",
        subtitle: "Sliders, bakes & morning staples",
        badge: "BR",
        accent: "bg-mustard/30 text-ink",
      },
    ],
  },
  {
    heading: "Dietary & Approach",
    items: [
      {
        label: "Vegan",
        href: "/category/vegan",
        subtitle: "Plant-forward everyday dishes",
        badge: "VG",
        accent: "bg-sage/60 text-forest",
      },
      {
        label: "Gluten-Free",
        href: "/category/gluten-free",
        subtitle: "Naturally wheat-free favorites",
        badge: "GF",
        accent: "bg-peach/50 text-ink",
      },
      {
        label: "30 Minutes or Less",
        href: "/recipes?maxTime=30",
        subtitle: "Fast weeknight wins",
        badge: "30m",
        accent: "bg-forest text-white",
      },
    ],
  },
];

export const POPULAR_SEARCHES = [
  "Garlic Pasta",
  "Chicken Curry",
  "Gnocchi Soup",
  "Cookies",
  "Vegetarian",
  "Breakfast",
  "Roast Potatoes",
];

export const CATEGORY_LABELS: Record<string, { title: string; description: string }> = {
  dinners: {
    title: "Dinners",
    description: "Reliable weeknight suppers and comforting one-pot mains made for busy evenings.",
  },
  breakfast: {
    title: "Breakfast",
    description: "Warm brunch bakes, savory sliders, and cozy morning favorites.",
  },
  baking: {
    title: "Baking",
    description: "Brown-butter cookies, crisp shortbread bars, and oven-baked treats.",
  },
  vegetarian: {
    title: "Vegetarian",
    description: "Vibrant meatless meals packed with spice, texture, and seasonal produce.",
  },
  "kitchen-tips": {
    title: "Kitchen Tips & Guides",
    description: "Smart technique primers, leftover transformations, and foolproof fundamentals.",
  },
  "meal-plans": {
    title: "Meal Plans",
    description: "Mix-and-match weekly staples that make dinner planning effortless.",
  },
  chicken: {
    title: "Chicken",
    description: "Juicy seared thighs, curries, and weeknight chicken favorites.",
  },
  pasta: {
    title: "Pasta",
    description: "Creamy skillet pastas, tortellini soups, and comforting noodle bowls.",
  },
  soups: {
    title: "Soups",
    description: "Brothy, creamy, and hearty soups built for cold evenings and easy leftovers.",
  },
  salads: {
    title: "Salads",
    description: "Fresh, crunchy salads and hearty bowls with bright homemade dressings.",
  },
  desserts: {
    title: "Desserts",
    description: "Sweet bars, bakery-style cookies, and crowd-pleasing treats.",
  },
  vegan: {
    title: "Vegan",
    description: "Dairy-free, plant-based recipes that never compromise on flavor.",
  },
  "gluten-free": {
    title: "Gluten-Free",
    description: "Naturally gluten-free mains, sides, and grain bowls.",
  },
};
