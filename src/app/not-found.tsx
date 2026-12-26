import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] pt-36 pb-24 px-5 sm:px-8 lg:px-10 bg-[#F8F7F3] flex items-center justify-center">
      <div className="max-w-xl text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A6854D]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-normal text-[#101D35]">
          The requested page could not be located.
        </h1>
        <p className="mt-5 text-base leading-[1.7] text-[#5A5F66]">
          The address may have moved or been mistyped. Return to the chambers
          home page or explore our practice areas.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#101D35] text-[#F8F7F3] hover:bg-[#18294A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/practice-areas"
            className="inline-flex items-center border border-[#101D35]/25 text-[#101D35] hover:border-[#C5A46D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            Practice Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
