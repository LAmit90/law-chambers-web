"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { contactEnquirySchema } from "@/lib/validation";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  practiceArea: string;
  description: string;
  consent: boolean;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  fullName: "",
  phone: "",
  email: "",
  practiceArea: "",
  description: "",
  consent: false,
  website: "",
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

interface ContactFormProps {
  defaultPracticeArea?: string;
}

export function ContactForm({ defaultPracticeArea = "" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    ...INITIAL_STATE,
    practiceArea: defaultPracticeArea,
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    const parsed = contactEnquirySchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not record your enquiry right now. Please call our chambers directly."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setServerMessage(
        data.message ||
          "Thank you. Your consultation enquiry has been received by the chambers."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while submitting your enquiry. Please try again or call our chambers directly."
      );
    }
  };

  const inputBase =
    "mt-2 block w-full bg-[#F8F7F3] border border-[#101D35]/20 px-4 py-3.5 text-sm text-[#101D35] placeholder:text-[#5A5F66]/65 transition-colors focus:border-[#C5A46D] focus:outline-none";

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#101D35]/12 p-7 sm:p-10"
      aria-labelledby="enquiry-form-heading"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A6854D]">
          Consultation Enquiry
        </p>
      </div>
      <h2
        id="enquiry-form-heading"
        className="mt-3 font-serif text-2xl sm:text-3xl font-normal text-[#101D35]"
      >
        Send a Brief Enquiry
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-[#5A5F66]">
        Share basic contact details and a short overview of your requirement.
        Our office will respond during consultation hours.
      </p>

      {/* Sensitive document caution */}
      <div className="mt-6 flex items-start gap-3 bg-[#F8F7F3] border-l-2 border-[#C5A46D] px-4 py-3.5 text-xs leading-relaxed text-[#333333]">
        <ShieldAlert
          className="w-4 h-4 text-[#A6854D] shrink-0 mt-0.5"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-[#101D35]">
            Privacy Note:
          </strong>{" "}
          Please do not include sensitive personal records, financial numbers,
          or confidential case documents in this public form. File attachments
          are intentionally disabled.
        </p>
      </div>

      {/* Success Banner */}
      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 border border-[#101D35]/20 bg-[#101D35] text-[#F8F7F3] px-5 py-4 text-sm"
        >
          <CheckCircle2
            className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium text-[#F8F7F3]">{serverMessage}</p>
            {referenceId && (
              <p className="mt-1 text-xs text-[#C5A46D]">
                Reference ID: <span className="font-mono">{referenceId}</span>
              </p>
            )}
          </div>
        </div>
      )}

      {/* Error Banner */}
      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-800/25 bg-red-50/70 text-red-950 px-5 py-4 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#101D35]"
          >
            Full Name <span className="text-[#A6854D]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
            className={`${inputBase} ${fieldErrors.fullName ? "border-red-700" : ""}`}
          />
          {fieldErrors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#101D35]"
          >
            Phone Number <span className="text-[#A6854D]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            className={`${inputBase} ${fieldErrors.phone ? "border-red-700" : ""}`}
          />
          {fieldErrors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#101D35]"
          >
            Email Address <span className="text-[#A6854D]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@example.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={`${inputBase} ${fieldErrors.email ? "border-red-700" : ""}`}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="practiceArea"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#101D35]"
          >
            Practice Area <span className="text-[#A6854D]">*</span>
          </label>
          <select
            id="practiceArea"
            name="practiceArea"
            required
            value={form.practiceArea}
            onChange={(e) => updateField("practiceArea", e.target.value)}
            aria-invalid={Boolean(fieldErrors.practiceArea)}
            aria-describedby={fieldErrors.practiceArea ? "practiceArea-error" : undefined}
            className={`${inputBase} ${fieldErrors.practiceArea ? "border-red-700" : ""}`}
          >
            <option value="">Select a practice area</option>
            {PRACTICE_AREAS.map((area) => (
              <option key={area.slug} value={area.title}>
                {area.title}
              </option>
            ))}
            <option value="General Legal Enquiry">General Legal Enquiry</option>
          </select>
          {fieldErrors.practiceArea && (
            <p id="practiceArea-error" className="mt-1.5 text-xs text-red-700">
              {fieldErrors.practiceArea}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="description"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#101D35]"
          >
            Brief Description of Enquiry <span className="text-[#A6854D]">*</span>
          </label>
          <span className="text-[11px] text-[#5A5F66]">
            {form.description.length} / 1500
          </span>
        </div>
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={1500}
          required
          placeholder="Briefly describe the nature of your enquiry (e.g., notice received, agreement review, property question) without sharing confidential documents."
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          aria-invalid={Boolean(fieldErrors.description)}
          aria-describedby={fieldErrors.description ? "description-error" : undefined}
          className={`${inputBase} resize-y ${fieldErrors.description ? "border-red-700" : ""}`}
        />
        {fieldErrors.description && (
          <p id="description-error" className="mt-1.5 text-xs text-red-700">
            {fieldErrors.description}
          </p>
        )}
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#101D35] border-[#101D35]/30 shrink-0"
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? "consent-error" : undefined}
          />
          <span className="text-xs leading-[1.65] text-[#5A5F66]">
            I understand that submitting this enquiry does not establish an
            advocate–client relationship, that no sensitive case documents are
            included, and I have read the{" "}
            <Link
              href="/privacy-policy"
              className="underline underline-offset-2 text-[#101D35] hover:text-[#A6854D]"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p id="consent-error" className="mt-1.5 text-xs text-red-700">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#101D35] text-[#F8F7F3] hover:bg-[#18294A] disabled:opacity-70 disabled:cursor-not-allowed px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry…</span>
            </>
          ) : (
            <>
              <span>Submit Consultation Enquiry</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
