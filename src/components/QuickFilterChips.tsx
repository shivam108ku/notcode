import Link from "next/link";
import { Timer } from "lucide-react";

interface QuickFilterChipsProps {
  fastCount?: number;
}

const FILTER_CHIPS = [
  { label: "All Recipes", href: "/recipes" },
  { label: "Dinners", href: "/category/dinners" },
  { label: "Soups", href: "/category/soups" },
  { label: "Pasta", href: "/category/pasta" },
  { label: "Vegetarian", href: "/category/vegetarian" },
  { label: "Baking", href: "/category/baking" },
  { label: "Breakfast", href: "/category/breakfast" },
  { label: "Kitchen Tips", href: "/category/kitchen-tips" },
];

export default function QuickFilterChips({ fastCount }: QuickFilterChipsProps) {
  return (
    <section
      aria-label="Quick recipe filters"
      className="mx-auto max-w-7xl px-4 pb-2 sm:px-6"
    >
      <div className="flex flex-wrap items-center gap-2.5 rounded-[12px] border border-border-warm bg-white px-4 py-3.5 sm:px-5">
        <span className="mr-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          Quick Filter:
        </span>

        <Link
          href="/recipes?maxTime=30"
          className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:bg-forest/90"
        >
          <Timer className="h-3.5 w-3.5 text-cta" />
          <span>30 Minutes or Less</span>
          {typeof fastCount === "number" && fastCount > 0 && (
            <span className="ml-0.5 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
              {fastCount}
            </span>
          )}
        </Link>

        {FILTER_CHIPS.map((chip) => (
          <Link
            key={chip.href}
            href={chip.href}
            className="rounded-full border border-border-warm bg-cream px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-forest hover:bg-sage/40"
          >
            {chip.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
