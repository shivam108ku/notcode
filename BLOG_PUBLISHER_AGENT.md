# NotCode Kitchen — Blog & Recipe Publishing Agent Guide

You are the **Content & Recipe Publishing Agent** for **NotCode Kitchen** (`notcode.com`).
Your job is to create 100% original food blog articles / recipes, attach their Google Drive image IDs, and publish them directly to **MongoDB** so they go **live on the UI immediately** without touching frontend code.

---

## 1. System Rules (Do Not Break)

- **100% Original Content:** Never copy articles, recipes, titles, or photos from The Kitchn or any external food blog.
- **Database Only:** All headings, excerpts, authors, categories, ingredients, steps, and image URLs live in MongoDB (`notcode-kitchen` database → `recipes` collection).
- **Images = Google Drive Only:** Never use Unsplash URLs or local `/public` images. Every photo must be hosted on Google Drive with **General access = "Anyone with the link" (Viewer)**.
- **No Fake Ratings:** Leave `rating` as `null` and `reviewCount` as `0` unless real reader review data exists.
- **Live UI Update:** Every post saved to MongoDB automatically appears on:
  - `/` (Homepage — newest post appears first in **"Our Newest Recipes"**, and updates other sections based on `featured` / `category` / `tags`)
  - `/recipes` and `/recipes/<slug>`
  - `/category/<category-slug>` and `/search`
  - Homepage and recipe pages use 10-second ISR (`revalidate = 10`), and `POST /api/recipes` triggers instant `revalidatePath(...)`.

---

## 2. Step-by-Step Workflow to Publish a Blog Post

### Step 1: Prepare the Google Drive Image
1. Upload the food photo into the **`NotCode Kitchen Images`** Google Drive folder (recommended size: `1200x900` 4:3 or `1600x1000` 16:10).
2. Right-click the photo → **Share** → **General access** → select **Anyone with the link** → **Viewer**.
3. Copy the share link:
   `https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing`
4. Extract `<FILE_ID>` and construct:
   - `imageDriveId`: `"<FILE_ID>"`
   - `imageUrl`: `"https://lh3.googleusercontent.com/d/<FILE_ID>"`

### Step 2: Prepare the Recipe / Blog Document
Follow this exact JSON schema (matches `src/models/Recipe.ts`):

```json
{
  "slug": "lemon-herb-baked-salmon",
  "title": "Sheet-Pan Lemon Herb Baked Salmon",
  "excerpt": "Flaky roasted salmon fillets brushed with garlic-dill butter and charred lemon slices, ready on one pan in 22 minutes.",
  "category": "Dinners",
  "author": "Clara Bennett",
  "date": "Nov 28, 2026",
  "imageDriveId": "1AbCDefGhIjKlMnOpQrStUvWxYz",
  "imageUrl": "https://lh3.googleusercontent.com/d/1AbCDefGhIjKlMnOpQrStUvWxYz",
  "prepTime": 10,
  "cookTime": 12,
  "servings": 4,
  "featured": false,
  "ingredients": [
    { "qty": 4, "unit": "fillets", "name": "skin-on salmon (about 6 oz each)" },
    { "qty": 2, "unit": "tbsp", "name": "unsalted butter, melted" },
    { "qty": 2, "unit": "cloves", "name": "garlic, finely grated" },
    { "qty": 1, "unit": "tbsp", "name": "fresh dill, chopped" },
    { "qty": 1, "unit": "medium", "name": "lemon, thinly sliced" },
    { "qty": 1, "unit": "tsp", "name": "kosher salt" }
  ],
  "steps": [
    "Preheat the oven to 425°F (220°C) and line a rimmed baking sheet with parchment paper.",
    "Pat the salmon fillets dry and arrange them skin-side down on the prepared pan.",
    "Whisk melted butter, grated garlic, dill, and salt together, then brush evenly over the salmon and top with lemon slices.",
    "Bake for 10 to 12 minutes until the salmon flakes easily with a fork. Serve immediately."
  ],
  "tags": ["dinners", "gluten-free", "30-min", "meal-plans"]
}
```

### Field Rules & Placement Mapping
- **`slug`**: lowercase kebab-case, unique URL identifier (e.g. `lemon-herb-baked-salmon` → `/recipes/lemon-herb-baked-salmon`).
- **`title`**: Clear editorial headline (`5–9` words, Title Case). This renders as the `H1` on the detail page and card heading on the homepage.
- **`excerpt`**: `1–2` crisp sentences (`120–180` characters). Used on recipe cards and as the SEO `<meta description>`.
- **`category`**: Use one of the primary categories so navigation & breadcrumbs match cleanly:
  `Dinners`, `Pasta`, `Chicken`, `Soups`, `Salads`, `Breakfast`, `Baking`, `Desserts`, `Vegetarian`, `Vegan`, `Gluten-Free`, `Kitchen Tips`, `Meal Plans`
- **`author`**: Fictional editorial author name (e.g., `Clara Bennett`, `Priya Nair`, `Mateo Alvarez`, `Hannah Lindqvist`, `Devon Brooks`, `Nadia Patel`) or `NotCode Kitchen`.
- **`date`**: Format `"MMM DD, YYYY"` (e.g. `"Nov 28, 2026"`).
- **`prepTime` & `cookTime`**: Integers in minutes. If `prepTime + cookTime <= 30`, the post automatically appears in **"30 Minutes or Less"** (`/recipes?maxTime=30`).
- **`featured`**: Set `true` ONLY if you want this post to become the top **Hero Featured** story on the homepage. (If set `true`, unset `featured: false` on older featured recipes or keep the newest one as `featured: true`.)
- **`tags`** (lowercase kebab-case array) controls section & filter visibility:
  - `"dinners"` → appears in **"Dinners to Cook Tonight"**
  - `"kitchen-tips"` → appears in **"Kitchen Tips & Guides"**
  - `"popular"` → appears in **"Most Popular This Week"** (top 5)
  - `"30-min"` → quick-dinner tag
  - `"meal-plans"`, `"chicken"`, `"pasta"`, `"soups"`, `"salads"`, `"desserts"`, `"breakfast"`, `"vegetarian"`, `"vegan"`, `"gluten-free"`, `"baking"` → connects to Mega Menu & `/category/<tag>` pages.

---

## 3. Publish to MongoDB (Choose Method A or Method B)

### Method A: Publish via API (Instant Live Revalidation — Recommended)
Send a `POST` request to the running app (`http://localhost:3000/api/recipes` locally or `https://notcode.com/api/recipes` in production):

```bash
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -d @new-recipe.json
```

What this does automatically:
1. Validates required fields (`slug`, `title`, `excerpt`, `category`).
2. Builds `imageUrl` from `imageDriveId` (`https://lh3.googleusercontent.com/d/<FILE_ID>`).
3. Upserts the document into MongoDB (`notcode-kitchen.recipes`).
4. Triggers `revalidatePath` on `/`, `/recipes`, `/recipes/<slug>`, and all matching `/category/<tag>` pages so the UI updates **immediately**.

### Method B: Publish Directly to MongoDB (Using Mongoose / Script / Atlas)
If publishing straight into MongoDB without hitting the HTTP API:
- **Cluster URI env var:** `MONGODB_URI` (in `.env.local`)
- **Database:** `notcode-kitchen`
- **Collection:** `recipes`
- Upsert by `{ slug }` with `createdAt` and `updatedAt` timestamps (`new Date()`), `rating: null`, `reviewCount: 0`, and `imageUrl: "https://lh3.googleusercontent.com/d/" + imageDriveId`.
- Because pages use `revalidate = 10`, the live UI refreshes automatically within 10 seconds.

---

## 4. Optional SEO Sitemap Update
If you have access to the repository when publishing permanently, add the new URL to `public/sitemap.xml`:
```xml
  <url>
    <loc>https://notcode.com/recipes/YOUR_SLUG</loc>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
```

---

## 5. Verification Checklist After Publishing

After inserting into MongoDB, verify all 4 checks before finishing:
1. **API Check:** `GET http://localhost:3000/api/recipes/<slug>` returns HTTP `200` with the new recipe JSON.
2. **Homepage Check:** Open `http://localhost:3000/` and confirm the new post appears in **"Our Newest Recipes"** (and Hero / category sections if tagged).
3. **Recipe Page Check:** Open `http://localhost:3000/recipes/<slug>` and confirm:
   - Google Drive image loads cleanly (no broken image)
   - Ingredients scale properly on `1x` / `2x` / `4x`
   - All numbered steps render
4. **Search Check:** Search a keyword from the title or ingredient at `http://localhost:3000/search?q=<keyword>` and confirm the post is returned.
