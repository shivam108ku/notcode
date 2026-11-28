import mongoose from "mongoose";
import Recipe from "../src/models/Recipe";
import { buildDriveImageUrl } from "../src/lib/drive";

// Load .env.local automatically when running via `pnpm dlx tsx scripts/seed.ts`
try {
  process.loadEnvFile(".env.local");
} catch {
  // Ignore if .env.local does not exist; environment variables may be set directly.
}

const STARTER_RECIPES = [
  {
    slug: "creamy-garlic-pasta",
    title: "Silky Roasted Garlic & Herb Pasta",
    excerpt:
      "Tender rigatoni tossed in a velvety garlic-infused cream sauce with nutty Parmesan, cracked black pepper, and fresh parsley in under 25 minutes.",
    category: "Pasta",
    author: "Clara Bennett",
    date: "Nov 26, 2026",
    imageDriveId:
      process.env.DRIVE_ID_CREAMY_GARLIC_PASTA ||
      "REPLACE_WITH_DRIVE_ID_CREAMY_GARLIC_PASTA",
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    featured: true,
    ingredients: [
      { qty: 12, unit: "oz", name: "rigatoni or fettuccine pasta" },
      { qty: 3, unit: "tbsp", name: "unsalted butter" },
      { qty: 6, unit: "cloves", name: "garlic, thinly sliced" },
      { qty: 1, unit: "cup", name: "heavy cream" },
      { qty: 0.75, unit: "cup", name: "finely grated Parmigiano-Reggiano" },
      { qty: 0.5, unit: "cup", name: "reserved starchy pasta water" },
      { qty: 0.25, unit: "cup", name: "fresh flat-leaf parsley, chopped" },
      { qty: 1, unit: "tsp", name: "kosher salt, plus more for pasta water" },
      { qty: 0.5, unit: "tsp", name: "freshly cracked black pepper" },
    ],
    steps: [
      "Bring a large pot of generously salted water to a boil and cook the pasta until just al dente, reserving 1 cup of cooking water before draining.",
      "In a wide skillet over medium-low heat, melt the butter and gently sauté the sliced garlic for 3 minutes until fragrant and golden at the edges without browning.",
      "Pour in the heavy cream and black pepper, bringing the mixture to a gentle simmer for 3 minutes until slightly thickened.",
      "Add the drained pasta, Parmigiano-Reggiano, and half of the reserved pasta water. Toss vigorously over low heat until the sauce turns glossy and clings to every noodle.",
      "Fold in the chopped parsley, adjust seasoning with salt, and serve immediately with extra grated cheese.",
    ],
    tags: ["pasta", "dinners", "vegetarian", "30-min", "meal-plans", "popular"],
  },
  {
    slug: "one-pot-chicken-curry",
    title: "Weeknight Coconut Chicken Curry",
    excerpt:
      "Juicy seared chicken thighs simmered with toasted cumin, ginger, sweet tomatoes, and rich coconut milk in a single Dutch oven.",
    category: "Dinners",
    author: "Priya Nair",
    date: "Nov 25, 2026",
    imageDriveId:
      process.env.DRIVE_ID_ONE_POT_CHICKEN_CURRY ||
      "REPLACE_WITH_DRIVE_ID_ONE_POT_CHICKEN_CURRY",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    featured: false,
    ingredients: [
      { qty: 1.5, unit: "lb", name: "boneless skinless chicken thighs, cut into bite-size pieces" },
      { qty: 2, unit: "tbsp", name: "neutral cooking oil" },
      { qty: 1, unit: "large", name: "yellow onion, finely diced" },
      { qty: 4, unit: "cloves", name: "garlic, minced" },
      { qty: 1, unit: "tbsp", name: "fresh ginger, grated" },
      { qty: 2, unit: "tsp", name: "ground coriander" },
      { qty: 1.5, unit: "tsp", name: "garam masala" },
      { qty: 0.5, unit: "tsp", name: "ground turmeric" },
      { qty: 1, unit: "cup", name: "crushed tomatoes" },
      { qty: 13.5, unit: "oz", name: "full-fat coconut milk" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
    ],
    steps: [
      "Pat the chicken dry and season lightly with salt. Warm the oil in a deep skillet or Dutch oven over medium-high heat.",
      "Add the diced onion and cook for 6 minutes until softened and lightly caramelized along the edges.",
      "Stir in the garlic, ginger, coriander, garam masala, and turmeric, cooking for 60 seconds until deeply aromatic.",
      "Add the chicken pieces and stir to coat in the spice paste, then pour in the crushed tomatoes and coconut milk.",
      "Simmer uncovered over medium-low heat for 16 to 18 minutes until the chicken is tender and the sauce thickens. Garnish with cilantro and serve with steamed rice.",
    ],
    tags: ["chicken", "dinners", "gluten-free", "meal-plans", "popular"],
  },
  {
    slug: "crispy-roast-potatoes",
    title: "Shatteringly Crisp Herb Roast Potatoes",
    excerpt:
      "The secret to glass-crisp edges and fluffy centers: parboiling with a pinch of baking soda before roasting in hot olive oil with rosemary.",
    category: "Kitchen Tips",
    author: "Hannah Lindqvist",
    date: "Nov 24, 2026",
    imageDriveId:
      process.env.DRIVE_ID_CRISPY_ROAST_POTATOES ||
      "REPLACE_WITH_DRIVE_ID_CRISPY_ROAST_POTATOES",
    prepTime: 15,
    cookTime: 45,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 3, unit: "lb", name: "Yukon Gold potatoes, peeled and cut into 2-inch chunks" },
      { qty: 0.5, unit: "tsp", name: "baking soda" },
      { qty: 0.25, unit: "cup", name: "extra-virgin olive oil" },
      { qty: 3, unit: "sprigs", name: "fresh rosemary, finely chopped" },
      { qty: 4, unit: "cloves", name: "garlic, smashed" },
      { qty: 1.5, unit: "tsp", name: "flaky sea salt" },
      { qty: 0.5, unit: "tsp", name: "black pepper" },
    ],
    steps: [
      "Preheat the oven to 450°F (230°C) with a heavy rimmed baking sheet warming on the center rack.",
      "Place the potatoes in a pot of salted water with the baking soda. Boil for 8 minutes until fork-tender on the outside but firm at the core.",
      "Drain well and shake the potatoes in the dry pot for 20 seconds to rough up the starchy exterior.",
      "Toss with olive oil, salt, and pepper, then carefully spread onto the preheated baking sheet in a single spaced layer.",
      "Roast for 40 to 45 minutes, flipping halfway through and adding rosemary and garlic in the final 10 minutes until deeply golden and crisp.",
    ],
    tags: ["kitchen-tips", "vegetarian", "vegan", "gluten-free", "dinners", "popular"],
  },
  {
    slug: "veg-biryani",
    title: "Fragrant Garden Vegetable Biryani",
    excerpt:
      "Long-grain basmati rice layered with spiced cauliflower, sweet carrots, caramelized onions, fresh mint, and saffron-infused warm milk.",
    category: "Vegetarian",
    author: "Priya Nair",
    date: "Nov 22, 2026",
    imageDriveId:
      process.env.DRIVE_ID_VEG_BIRYANI ||
      "REPLACE_WITH_DRIVE_ID_VEG_BIRYANI",
    prepTime: 25,
    cookTime: 35,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 2, unit: "cups", name: "aged basmati rice, rinsed and soaked 20 minutes" },
      { qty: 2, unit: "cups", name: "cauliflower florets, bite-sized" },
      { qty: 1, unit: "cup", name: "carrots and green beans, diced" },
      { qty: 2, unit: "medium", name: "red onions, thinly sliced" },
      { qty: 0.5, unit: "cup", name: "plain whole-milk yogurt" },
      { qty: 2, unit: "tsp", name: "biryani spice blend or garam masala" },
      { qty: 3, unit: "tbsp", name: "ghee or neutral oil" },
      { qty: 0.25, unit: "cup", name: "warm milk steeped with a pinch of saffron" },
      { qty: 0.5, unit: "cup", name: "fresh mint and cilantro leaves, chopped" },
    ],
    steps: [
      "Parboil the soaked basmati rice in salted water with 2 whole cardamom pods until 75% cooked, about 5 minutes, then drain.",
      "In a heavy Dutch oven, cook the sliced onions in ghee over medium heat until deeply browned; set half aside for topping.",
      "Add the cauliflower, carrots, green beans, yogurt, and biryani spice to the pot and sauté for 6 minutes until coated and tender-crisp.",
      "Layer the partially cooked rice evenly over the vegetables, scatter the herbs and reserved onions on top, and drizzle with saffron milk.",
      "Cover tightly with a lid and steam on the lowest heat setting for 18 minutes. Rest 5 minutes before fluffing gently from the side.",
    ],
    tags: ["vegetarian", "gluten-free", "dinners", "meal-plans"],
  },
  {
    slug: "chocolate-chip-cookies",
    title: "Brown Butter Bakery Chocolate Chip Cookies",
    excerpt:
      "Toasted brown butter, dark muscovado sugar, and chopped bittersweet chocolate create crisp lace edges with gooey, caramel-rich centers.",
    category: "Baking",
    author: "Mateo Alvarez",
    date: "Nov 21, 2026",
    imageDriveId:
      process.env.DRIVE_ID_CHOCOLATE_CHIP_COOKIES ||
      "REPLACE_WITH_DRIVE_ID_CHOCOLATE_CHIP_COOKIES",
    prepTime: 20,
    cookTime: 12,
    servings: 24,
    featured: false,
    ingredients: [
      { qty: 1, unit: "cup", name: "unsalted butter" },
      { qty: 1, unit: "cup", name: "packed dark brown sugar" },
      { qty: 0.5, unit: "cup", name: "granulated sugar" },
      { qty: 2, unit: "large", name: "eggs, room temperature" },
      { qty: 2, unit: "tsp", name: "pure vanilla extract" },
      { qty: 2.25, unit: "cups", name: "all-purpose flour" },
      { qty: 1, unit: "tsp", name: "baking soda" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
      { qty: 10, unit: "oz", name: "bittersweet chocolate chunks" },
    ],
    steps: [
      "Melt the butter in a light-colored saucepan over medium heat, swirling occasionally until foaming subsides and golden brown flecks smell nutty. Pour into a mixing bowl and cool for 10 minutes.",
      "Whisk both sugars into the brown butter until smooth, then beat in the eggs and vanilla extract until glossy and pale.",
      "Fold in the flour, baking soda, and salt until just a few streaks remain, then stir in the chocolate chunks.",
      "Scoop 2-tablespoon mounds onto parchment-lined baking sheets and chill for at least 30 minutes while preheating the oven to 350°F (175°C).",
      "Bake for 11 to 13 minutes until the edges are golden brown and the centers still look slightly soft. Sprinkle with flaky salt and cool on the pan.",
    ],
    tags: ["baking", "desserts", "vegetarian", "popular"],
  },
  {
    slug: "gnocchi-sausage-soup",
    title: "Creamy Tuscan Gnocchi & Sausage Soup",
    excerpt:
      "Pillowy potato gnocchi simmered with savory Italian sausage, baby spinach, sun-dried tomatoes, and sweet garlic broth in 30 minutes.",
    category: "Soups",
    author: "Nadia Patel",
    date: "Nov 20, 2026",
    imageDriveId:
      process.env.DRIVE_ID_GNOCCHI_SAUSAGE_SOUP ||
      "REPLACE_WITH_DRIVE_ID_GNOCCHI_SAUSAGE_SOUP",
    prepTime: 10,
    cookTime: 20,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 1, unit: "lb", name: "sweet or mild Italian pork sausage, casings removed" },
      { qty: 1, unit: "medium", name: "yellow onion, diced" },
      { qty: 3, unit: "cloves", name: "garlic, minced" },
      { qty: 4, unit: "cups", name: "low-sodium chicken broth" },
      { qty: 16, unit: "oz", name: "shelf-stable potato gnocchi" },
      { qty: 0.75, unit: "cup", name: "heavy cream" },
      { qty: 3, unit: "cups", name: "fresh baby spinach" },
      { qty: 0.33, unit: "cup", name: "sun-dried tomatoes, chopped" },
    ],
    steps: [
      "Brown the sausage in a large soup pot over medium-high heat, breaking it into bite-size crumbles with a wooden spoon.",
      "Add the diced onion and garlic, sautéing in the rendered drippings for 4 minutes until translucent.",
      "Pour in the chicken broth and sun-dried tomatoes, scraping up browned bits from the bottom of the pot, and bring to a boil.",
      "Drop in the gnocchi and simmer for 4 minutes until they float and turn tender.",
      "Lower the heat, stir in the heavy cream and baby spinach until wilted, and ladle into warmed bowls.",
    ],
    tags: ["soups", "dinners", "30-min", "popular"],
  },
  {
    slug: "breakfast-sliders",
    title: "Maple Bacon & Cheddar Breakfast Sliders",
    excerpt:
      "Warm brioche rolls layered with soft-folded eggs, sharp cheddar, smoky bacon, and brushed with maple-mustard butter before baking.",
    category: "Breakfast",
    author: "Devon Brooks",
    date: "Nov 19, 2026",
    imageDriveId:
      process.env.DRIVE_ID_BREAKFAST_SLIDERS ||
      "REPLACE_WITH_DRIVE_ID_BREAKFAST_SLIDERS",
    prepTime: 15,
    cookTime: 15,
    servings: 12,
    featured: false,
    ingredients: [
      { qty: 12, unit: "pack", name: "sweet brioche or Hawaiian slider rolls" },
      { qty: 8, unit: "large", name: "eggs, whisked with 2 tbsp milk" },
      { qty: 8, unit: "slices", name: "cooked smoky bacon" },
      { qty: 6, unit: "slices", name: "sharp white cheddar cheese" },
      { qty: 3, unit: "tbsp", name: "unsalted butter, melted" },
      { qty: 1, unit: "tbsp", name: "pure maple syrup" },
      { qty: 1, unit: "tsp", name: "Dijon mustard" },
    ],
    steps: [
      "Preheat the oven to 350°F (175°C) and grease a 9x13-inch baking dish. Slice the connected sheet of slider rolls in half horizontally.",
      "Softly scramble the whisked eggs in a nonstick skillet over medium-low heat until creamy and just set.",
      "Place the bottom slab of rolls in the baking dish and layer with half the cheddar, the scrambled eggs, bacon, and remaining cheddar.",
      "Set the top slab of rolls over the cheese. Stir together melted butter, maple syrup, and Dijon mustard, then brush generously over the tops.",
      "Cover loosely with foil and bake for 10 minutes, then uncover for 5 more minutes until golden and melty.",
    ],
    tags: ["breakfast", "30-min", "meal-plans"],
  },
  {
    slug: "hash-brown-casserole",
    title: "Golden Skillet Hash Brown Brunch Bake",
    excerpt:
      "Crisp shredded potatoes baked in a savory sour cream, chive, and aged Gruyère custard with a crunchy cornflake-butter topping.",
    category: "Breakfast",
    author: "Clara Bennett",
    date: "Nov 18, 2026",
    imageDriveId:
      process.env.DRIVE_ID_HASH_BROWN_CASSEROLE ||
      "REPLACE_WITH_DRIVE_ID_HASH_BROWN_CASSEROLE",
    prepTime: 15,
    cookTime: 40,
    servings: 8,
    featured: false,
    ingredients: [
      { qty: 30, unit: "oz", name: "frozen shredded hash browns, thawed and squeezed dry" },
      { qty: 1, unit: "cup", name: "sour cream" },
      { qty: 1, unit: "cup", name: "whole milk" },
      { qty: 2, unit: "cups", name: "shredded Gruyère or sharp cheddar cheese" },
      { qty: 0.25, unit: "cup", name: "fresh chives, finely snipped" },
      { qty: 4, unit: "tbsp", name: "unsalted butter, melted" },
      { qty: 1.5, unit: "cups", name: "lightly crushed cornflakes" },
      { qty: 1, unit: "tsp", name: "kosher salt" },
    ],
    steps: [
      "Preheat the oven to 375°F (190°C) and butter a 9x13-inch ceramic baking dish.",
      "In a large mixing bowl, whisk together the sour cream, milk, salt, and half of the melted butter.",
      "Fold in the dried hash browns, shredded cheese, and chives until evenly combined, then press into the baking dish.",
      "Toss the crushed cornflakes with the remaining melted butter and scatter over the potato mixture.",
      "Bake uncovered for 40 minutes until bubbling around the edges and crisp and golden on top.",
    ],
    tags: ["breakfast", "vegetarian", "baking"],
  },
  {
    slug: "garlic-mashed-potatoes",
    title: "Velvet Roasted Garlic Mashed Potatoes",
    excerpt:
      "The essential holiday and Sunday-supper method: warm infused cream, sweet roasted garlic, and riced Yukon Golds for cloud-like texture.",
    category: "Kitchen Tips",
    author: "Hannah Lindqvist",
    date: "Nov 17, 2026",
    imageDriveId:
      process.env.DRIVE_ID_GARLIC_MASHED_POTATOES ||
      "REPLACE_WITH_DRIVE_ID_GARLIC_MASHED_POTATOES",
    prepTime: 15,
    cookTime: 25,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 3, unit: "lb", name: "Yukon Gold potatoes, peeled and quartered" },
      { qty: 1, unit: "cup", name: "heavy cream or whole milk" },
      { qty: 6, unit: "tbsp", name: "unsalted butter, cubed" },
      { qty: 5, unit: "cloves", name: "garlic, gently smashed" },
      { qty: 1.5, unit: "tsp", name: "kosher salt" },
      { qty: 0.25, unit: "tsp", name: "white or black pepper" },
    ],
    steps: [
      "Cover the potatoes with cold salted water by 1 inch, bring to a simmer, and cook for 18 minutes until completely tender.",
      "While potatoes simmer, heat the cream, butter, and smashed garlic in a small saucepan over low heat for 10 minutes without boiling.",
      "Drain the potatoes well and return them to the warm dry pot for 1 minute to evaporate excess moisture.",
      "Pass the potatoes through a ricer or mash gently until smooth, removing the garlic cloves from the cream (or mashing them in for deeper flavor).",
      "Fold the warm infused cream and butter into the potatoes in two additions until silky, seasoning with salt and pepper.",
    ],
    tags: ["kitchen-tips", "vegetarian", "gluten-free"],
  },
  {
    slug: "shepherds-pie-leftovers",
    title: "Leftover Roast Shepherd's Pie Skillet",
    excerpt:
      "Turn Sunday roast beef or lamb and leftover mashed potatoes into a bubbling, savory skillet supper under a golden broiled crust.",
    category: "Kitchen Tips",
    author: "Devon Brooks",
    date: "Nov 16, 2026",
    imageDriveId:
      process.env.DRIVE_ID_SHEPHERDS_PIE_LEFTOVERS ||
      "REPLACE_WITH_DRIVE_ID_SHEPHERDS_PIE_LEFTOVERS",
    prepTime: 15,
    cookTime: 25,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 3, unit: "cups", name: "shredded or chopped leftover roast beef or lamb" },
      { qty: 1, unit: "medium", name: "onion, diced" },
      { qty: 2, unit: "medium", name: "carrots, finely diced" },
      { qty: 1, unit: "cup", name: "frozen peas" },
      { qty: 2, unit: "tbsp", name: "tomato paste" },
      { qty: 1.5, unit: "cups", name: "beef or vegetable broth" },
      { qty: 1, unit: "tbsp", name: "Worcestershire sauce" },
      { qty: 3, unit: "cups", name: "warm mashed potatoes" },
    ],
    steps: [
      "Preheat the oven to 400°F (200°C). In an oven-safe cast-iron skillet, sauté the onion and carrots in a slick of oil for 6 minutes.",
      "Stir in the tomato paste and cook for 1 minute until darkened, then add the chopped roast meat, broth, and Worcestershire sauce.",
      "Simmer for 6 minutes until thickened into a rich gravy, then fold in the frozen peas.",
      "Spoon the warm mashed potatoes over the filling and swirl the top with the back of a spoon to create crisp ridges.",
      "Bake for 18 to 20 minutes until bubbling and lightly browned on the peaks.",
    ],
    tags: ["kitchen-tips", "dinners", "meal-plans"],
  },
  {
    slug: "toffee-bars",
    title: "Salted Pecan & Dark Chocolate Toffee Bars",
    excerpt:
      "Crisp shortbread layered with homemade caramelized butter toffee, melted dark chocolate, and toasted pecans—no candy thermometer required.",
    category: "Baking",
    author: "Mateo Alvarez",
    date: "Nov 15, 2026",
    imageDriveId:
      process.env.DRIVE_ID_TOFFEE_BARS ||
      "REPLACE_WITH_DRIVE_ID_TOFFEE_BARS",
    prepTime: 15,
    cookTime: 20,
    servings: 20,
    featured: false,
    ingredients: [
      { qty: 1, unit: "cup", name: "unsalted butter, softened" },
      { qty: 1, unit: "cup", name: "packed light brown sugar" },
      { qty: 1, unit: "large", name: "egg yolk" },
      { qty: 1, unit: "tsp", name: "vanilla extract" },
      { qty: 2, unit: "cups", name: "all-purpose flour" },
      { qty: 8, unit: "oz", name: "dark chocolate chips" },
      { qty: 0.75, unit: "cup", name: "toasted pecans, finely chopped" },
      { qty: 0.5, unit: "tsp", name: "flaky sea salt" },
    ],
    steps: [
      "Preheat the oven to 350°F (175°C) and line a 9x13-inch baking pan with parchment paper.",
      "Cream the butter and brown sugar until fluffy, beat in the egg yolk and vanilla, then mix in the flour and a pinch of salt.",
      "Press the dough evenly into the lined pan and bake for 18 to 20 minutes until golden brown across the edges.",
      "Immediately scatter the dark chocolate chips over the hot crust, wait 3 minutes for them to soften, then spread into an even layer.",
      "Top with chopped pecans and flaky sea salt, chill until firm, and slice into neat squares.",
    ],
    tags: ["baking", "desserts", "vegetarian"],
  },
  {
    slug: "sausage-tortellini-soup",
    title: "30-Minute Spinach & Tortellini Sausage Soup",
    excerpt:
      "Cheese-filled tortellini bobbing in an herb-tomato broth with browned Italian sausage, sweet basil, and a swirl of cream.",
    category: "Soups",
    author: "Nadia Patel",
    date: "Nov 14, 2026",
    imageDriveId:
      process.env.DRIVE_ID_SAUSAGE_TORTELLINI_SOUP ||
      "REPLACE_WITH_DRIVE_ID_SAUSAGE_TORTELLINI_SOUP",
    prepTime: 10,
    cookTime: 20,
    servings: 6,
    featured: false,
    ingredients: [
      { qty: 1, unit: "lb", name: "Italian turkey or pork sausage" },
      { qty: 1, unit: "medium", name: "onion, diced" },
      { qty: 3, unit: "cloves", name: "garlic, minced" },
      { qty: 14.5, unit: "oz", name: "diced fire-roasted tomatoes" },
      { qty: 5, unit: "cups", name: "chicken broth" },
      { qty: 9, unit: "oz", name: "fresh refrigerated cheese tortellini" },
      { qty: 2, unit: "cups", name: "baby spinach leaves" },
      { qty: 0.5, unit: "cup", name: "heavy cream" },
    ],
    steps: [
      "Cook the sausage in a Dutch oven over medium-high heat until browned, breaking up clumps as it cooks.",
      "Add the onion and garlic and stir for 4 minutes until fragrant.",
      "Pour in the fire-roasted tomatoes and chicken broth; bring to a rolling simmer for 5 minutes.",
      "Add the refrigerated tortellini and cook for 4 minutes until tender and plump.",
      "Remove from heat, stir in the baby spinach and heavy cream, and top with freshly grated Parmesan.",
    ],
    tags: ["soups", "dinners", "30-min", "pasta", "meal-plans"],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.error(
      "Missing MONGODB_URI. Add your MongoDB Atlas connection string to .env.local before seeding."
    );
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB. Seeding 12 starter recipes...");

  for (const item of STARTER_RECIPES) {
    const imageUrl = buildDriveImageUrl(item.imageDriveId);
    await Recipe.findOneAndUpdate(
      { slug: item.slug },
      { ...item, imageUrl },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log(`  Seeded: ${item.slug}`);
  }

  console.log("Done! 12 recipes are in MongoDB.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
