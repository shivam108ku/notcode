import Link from "next/link";
import { MEGA_MENU_COLUMNS } from "@/lib/siteConfig";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full z-50 border-b border-border-warm bg-white shadow-lg"
      onMouseLeave={onClose}
    >
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-4 flex items-center justify-between border-b border-border-warm pb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
            Browse Recipe Index
          </span>
          <Link
            href="/recipes"
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-[0.12em] text-forest underline-offset-4 hover:underline"
          >
            View All Recipes →
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {MEGA_MENU_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center gap-3 rounded-lg p-1.5 transition hover:bg-cream"
                    >
                      <span
                        className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-lg text-xs font-bold tracking-wider ${item.accent}`}
                      >
                        {item.badge}
                      </span>
                      <div>
                        <p className="font-serif text-base font-bold text-ink group-hover:text-forest">
                          {item.label}
                        </p>
                        <p className="text-xs text-muted">{item.subtitle}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
