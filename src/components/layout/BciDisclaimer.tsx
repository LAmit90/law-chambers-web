"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "bci_disclaimer_accepted_v1";

/**
 * Dignified, subtle bottom-docked Bar Council of India (Rule 36) notice.
 * Avoids blocking the hero viewport completely on first load while ensuring
 * clear user acknowledgement and compliance with Indian legal conduct rules.
 */
export function BciDisclaimer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = window.localStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors in strict privacy browsers
    }
  }, []);

  const acknowledge = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Bar Council of India disclaimer"
      className="fixed bottom-4 inset-x-4 z-40 max-w-4xl mx-auto bg-[#101D35] text-[#F8F7F3] border border-[#C5A46D]/40 shadow-2xl px-5 py-4 sm:px-6 sm:py-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <p className="text-xs leading-[1.65] text-[#F8F7F3]/85">
          <span className="font-semibold text-[#C5A46D] uppercase tracking-[0.12em] mr-1.5">
            Disclaimer:
          </span>
          In compliance with Bar Council of India rules, this website is solely
          for informational purposes and does not constitute advertisement,
          solicitation, or legal advice. By continuing, you confirm you are
          accessing this information voluntarily.{" "}
          <Link
            href="/privacy-policy"
            className="underline underline-offset-2 text-[#C5A46D] hover:text-[#D9C093]"
          >
            Read Notice
          </Link>
        </p>

        <button
          type="button"
          onClick={acknowledge}
          className="shrink-0 bg-[#C5A46D] text-[#101D35] hover:bg-[#D9C093] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          I Agree
        </button>
      </div>
    </aside>
  );
}
