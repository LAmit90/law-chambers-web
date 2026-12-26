import { MessageCircle } from "lucide-react";
import { FIRM_CONFIG } from "@/config/firm";

interface WhatsAppButtonProps {
  topic?: string;
  label?: string;
  variant?: "outline" | "solid" | "link";
  className?: string;
}

export function WhatsAppButton({
  topic,
  label = "Message on WhatsApp",
  variant = "outline",
  className = "",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/${FIRM_CONFIG.whatsappNumber}?text=${FIRM_CONFIG.whatsappPrefill(topic)}`;

  if (variant === "link") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`link-editorial text-sm font-medium text-[#101D35] hover:text-[#A6854D] transition-colors ${className}`}
      >
        <MessageCircle className="w-4 h-4 text-[#C5A46D]" strokeWidth={1.6} aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  const base =
    variant === "solid"
      ? "bg-[#101D35] text-[#F8F7F3] border border-[#101D35] hover:bg-[#18294A]"
      : "bg-transparent text-[#101D35] border border-[#101D35]/25 hover:border-[#C5A46D] hover:text-[#101D35]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${base} ${className}`}
    >
      <MessageCircle className="w-4 h-4 text-[#C5A46D]" strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
