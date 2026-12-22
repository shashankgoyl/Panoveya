"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, SearchCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessTypes } from "@/lib/forms/options";
import { listingCheckSchema, type ListingCheck, type ListingCheckInput } from "@/lib/forms/schemas";
import { CheckboxField, HoneypotField, SelectField, TextField } from "./fields";
import { SubmitAlert, SuccessPanel, type FallbackContact } from "./form-status";
import { useLeadSubmit } from "./use-lead-submit";

export function ListingCheckForm({ fallback }: { fallback: FallbackContact }) {
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset: resetForm,
    formState: { errors, isSubmitting },
  } = useForm<ListingCheckInput, unknown, ListingCheck>({
    resolver: zodResolver(listingCheckSchema),
    mode: "onTouched",
    defaultValues: { phone: "+91 ", website: "", consent: false as unknown as true },
  });
  const { outcome, submit, reset } = useLeadSubmit<ListingCheckInput>("/api/listing-check", setError);

  if (outcome.state === "success") {
    return (
      <SuccessPanel
        title="Got it! We'll check your listing."
        message={outcome.message}
        nextSteps="Within 24 hours we'll WhatsApp you a short report: what your Google Maps listing shows today and the 3 things that would help most. Free, no obligation."
        resetLabel="Check another listing"
        onReset={() => {
          resetForm();
          reset();
        }}
      />
    );
  }

  const summary = () => {
    const v = getValues();
    return [
      `Business: ${v.businessName ?? ""}`,
      `Google Maps link: ${v.mapsUrl ?? ""}`,
      `Type: ${v.businessType ?? ""}`,
      `Area: ${v.location ?? ""}`,
      `Name: ${v.name ?? ""}`,
      `Phone: ${v.phone ?? ""}`,
      `Email: ${v.email ?? ""}`,
    ].join("\n");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => submit(values as ListingCheckInput))}
      className="relative space-y-6"
      aria-describedby="lc-required-note"
    >
      <p id="lc-required-note" className="text-sm text-ink-500">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="lc-business"
          label="Business name"
          required
          autoComplete="organization"
          registration={register("businessName")}
          error={errors.businessName}
        />
        <SelectField
          id="lc-type"
          label="Type of business"
          required
          options={businessTypes}
          registration={register("businessType")}
          error={errors.businessType}
        />
        <TextField
          id="lc-maps"
          label="Google Maps link"
          type="url"
          inputMode="url"
          required
          placeholder="https://maps.app.goo.gl/…"
          hint="In Google Maps, open your business → Share → Copy link."
          registration={register("mapsUrl")}
          error={errors.mapsUrl}
          className="sm:col-span-2"
        />
        <TextField
          id="lc-location"
          label="Area and city"
          required
          placeholder="e.g. Connaught Place, Delhi"
          autoComplete="address-level2"
          registration={register("location")}
          error={errors.location}
        />
        <TextField
          id="lc-name"
          label="Your name"
          required
          autoComplete="name"
          registration={register("name")}
          error={errors.name}
        />
        <TextField
          id="lc-phone"
          label="WhatsApp number"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          hint="We send your report here."
          registration={register("phone")}
          error={errors.phone}
        />
        <TextField
          id="lc-email"
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          registration={register("email")}
          error={errors.email}
        />
      </div>

      <HoneypotField registration={register("website")} />

      <CheckboxField
        id="lc-consent"
        registration={register("consent")}
        error={errors.consent}
        label={
          <>
            I agree that SpotVibe may store my details and contact me about my listing, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-mint-700 underline underline-offset-2">
              privacy policy
            </Link>
            . <span className="text-red-700">*</span>
          </>
        }
      />

      <div aria-live="polite">
        <SubmitAlert
          outcome={outcome}
          fallback={fallback}
          mailtoSubject="Free Google Maps listing check"
          mailtoBody={summary}
        />
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <SearchCheck aria-hidden /> Check my listing for free
          </>
        )}
      </Button>
    </form>
  );
}
