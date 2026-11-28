# NotCode Kitchen (`notcode.com`)

**Simple recipes, made special, for real home cooks.**

NotCode Kitchen is an editorial food blog built with Next.js 15 (App Router), TypeScript, Tailwind CSS 4, MongoDB Atlas (Mongoose), and Google Drive image hosting.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, ISR / SSG) + React 19 + TypeScript
- **Package Manager:** `pnpm` only
- **Styling:** Tailwind CSS 4 + `next/font/google` (`Playfair Display` & `Inter`)
- **Database:** MongoDB Atlas + Mongoose (`recipes` and `subscribers` collections)
- **Images:** Google Drive (`https://lh3.googleusercontent.com/d/<FILE_ID>`) served via `next/image`
- **Auth:** None in v1 (all recipes are public; newsletter is email-only)

---

## Local Development Setup

1. **Install dependencies (using `pnpm` only):**

   ```bash
   pnpm install
   ```

2. **Configure environment variables in `.env.local`:**

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/notcode-kitchen?retryWrites=true&w=majority
   GOOGLE_DRIVE_FOLDER_ID=your_google_drive_folder_id_optional
   NEXT_PUBLIC_SITE_URL=https://notcode.com
   ```

3. **Seed the 12 starter recipes into MongoDB:**

   ```bash
   pnpm dlx tsx scripts/seed.ts
   ```

4. **Start the development server:**

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000`.

---

## How to Add a New Recipe & Upload Photos (Google Drive + MongoDB)

In v1 there is no admin login panel. Adding recipes and photos happens directly via Google Drive + MongoDB:

1. **Upload the photo to Google Drive:**
   - Open your Google Drive folder named **`NotCode Kitchen Images`**.
   - Upload your food photo (recommended: 4:3 at `1200x900` or 16:10 at `1600x1000`).
2. **Make the photo publicly viewable:**
   - Right-click the uploaded file → **Share**.
   - Under **General access**, choose **Anyone with the link** → **Viewer**.
   - Click **Copy link**. It looks like:
     `https://drive.google.com/file/d/1AbCDefGhIjKlMnOpQrStUvWxYz/view?usp=sharing`
   - Extract the `FILE_ID` between `/d/` and `/view`.
3. **Add or update the recipe document in MongoDB (`recipes` collection):**
   - Set `imageDriveId` to `<FILE_ID>`.
   - Set `imageUrl` to `https://lh3.googleusercontent.com/d/<FILE_ID>`.
   - You can insert/update directly in MongoDB Atlas (Compass / Atlas UI), via `scripts/seed.ts`, or by sending a `POST` request to `/api/recipes`.

> **Tip:** You can also pass `DRIVE_ID_CREAMY_GARLIC_PASTA=...` (or `DRIVE_ID_<UPPERCASE_SLUG>=...`) in `.env.local` before running `pnpm dlx tsx scripts/seed.ts` to populate real Drive IDs automatically during seeding.

---

## Deploying to Vercel & Connecting `notcode.com`

1. **Push your repository** to GitHub, GitLab, or Bitbucket.
2. **Import the project in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and select your repository.
   - Vercel automatically detects Next.js and uses `pnpm` when `pnpm-lock.yaml` is present.
3. **Set Environment Variables in Vercel:**
   - In your Vercel project → **Settings → Environment Variables**, add:
     - `MONGODB_URI`: your MongoDB Atlas production connection string (make sure MongoDB Atlas Network Access allows connections from Vercel, e.g., `0.0.0.0/0` or Vercel IP integration).
     - `GOOGLE_DRIVE_FOLDER_ID` *(optional)*: your Drive folder ID for reference.
     - `NEXT_PUBLIC_SITE_URL`: `https://notcode.com`
4. **Deploy** and verify the live preview URL.
5. **Connect `notcode.com`:**
   - Go to **Settings → Domains** in your Vercel project.
   - Add `notcode.com` (and `www.notcode.com` redirecting to `notcode.com`).
   - Update your DNS registrar records (`A` record / `CNAME`) as instructed by Vercel until SSL shows **Valid Configuration**.

---

## Project Structure

- `src/app/` — App Router pages (`/`, `/recipes`, `/recipes/[slug]`, `/category/[slug]`, `/search`, `/about`, `/newsletter`) and API routes (`/api/recipes`, `/api/recipes/[slug]`, `/api/newsletter`)
- `src/components/` — `Header`, `MegaMenu`, `Hero`, `QuickFilterChips`, `RecipeCard`, `RecipeGrid`, `RecipeDetail`, `RatingStars`, `SearchBar`, `NewsletterBox`, `Footer`, `RecipeImage`, `AuthorByline`
- `src/lib/` — `mongodb.ts` (`connectDB()`), `recipes.ts`, `drive.ts`, `siteConfig.ts`, `types.ts`
- `src/models/` — Mongoose schemas (`Recipe.ts`, `Subscriber.ts`)
- `scripts/seed.ts` — Seeds all 12 starter recipes into MongoDB
- `public/` — `robots.txt`, `sitemap.xml`, `favicon.svg`
