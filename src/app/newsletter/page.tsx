import type { Metadata } from "next";
import NewsletterBox from "@/components/NewsletterBox";

export const metadata: Metadata = {
  title: "Newsletter — The NotCode Daily",
  description:
    "Subscribe to The NotCode Daily for first access to our newest recipes and our free Weekly Meal Plan.",
  alternates: {
    canonical: "https://notcode.com/newsletter",
  },
};

const MEAL_PLAN_HIGHLIGHTS = [
  {
    day: "Monday",
    dish: "Silky Roasted Garlic & Herb Pasta",
    note: "On the table in 25 minutes using pantry staples.",
  },
  {
    day: "Wednesday",
    dish: "Weeknight Coconut Chicken Curry",
    note: "One-pot simmer with extra sauce for Thursday lunches.",
  },
  {
    day: "Friday",
    dish: "Creamy Tuscan Gnocchi & Sausage Soup",
    note: "Cozy 30-minute bowl with spinach and sun-dried tomatoes.",
  },
  {
    day: "Weekend Bake",
    dish: "Brown Butter Bakery Chocolate Chip Cookies",
    note: "Make-ahead dough that bakes up crisp and chewy.",
  },
];

export default function NewsletterPage() {
  return (
    <div className="pb-12">
      <section className="border-b border-border-warm bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            The NotCode Daily
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold leading-tight text-ink md:text-[40px]">
            Get Our Free Weekly Meal Plan
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted">
            Every week we send home cooks a balanced five-night dinner roadmap, fresh seasonal recipes, and practical prep shortcuts—100% free, zero clutter.
          </p>
        </div>
      </section>

      <NewsletterBox />

      <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <div className="rounded-[12px] border border-border-warm bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Sample Dispatch
          </p>
          <h2 className="mt-1 font-serif text-[28px] font-bold text-ink">
            Inside This Week&apos;s Meal Plan
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {MEAL_PLAN_HIGHLIGHTS.map((item) => (
              <div
                key={item.day}
                className="rounded-[12px] border border-border-warm bg-cream/60 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  {item.day}
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-ink">
                  {item.dish}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
