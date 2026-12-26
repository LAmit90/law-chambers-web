import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
}

export function Breadcrumbs({ items, tone = "light" }: BreadcrumbsProps) {
  const isLight = tone === "light";

  return (
    <nav aria-label="Breadcrumb" className="text-xs tracking-[0.06em] uppercase">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${
                    isLight ? "text-[#F8F7F3]/40" : "text-[#5A5F66]/50"
                  }`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    isLight
                      ? "text-[#F8F7F3]/70 hover:text-[#C5A46D]"
                      : "text-[#5A5F66] hover:text-[#101D35]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLight ? "text-[#C5A46D]" : "text-[#101D35] font-medium"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
