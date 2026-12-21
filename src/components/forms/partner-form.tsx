"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { partnerProfessions } from "@/lib/forms/options";
import {
  partnerApplicationSchema,
  type PartnerApplication,
  type PartnerApplicationInput,
} from "@/lib/forms/schemas";
import {
  CheckboxField,
  HoneypotField,
  SelectField,
  TextField,
  TextareaField,
} from "./fields";
import { SubmitAlert, SuccessPanel, type FallbackContact } from "./form-status";
import { useLeadSubmit } from "./use-lead-submit";

export function PartnerForm({ fallback }: { fallback: FallbackContact }) {
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset: resetForm,
    formState: { errors, isSubmitting },
  } = useForm<PartnerApplicationInput, unknown, PartnerApplication>({
    resolver: zodResolver(partnerApplicationSchema),
    mode: "onTouched",
    defaultValues: {
      phone: "+91 ",
      website: "",
      consent: false as unknown as true,
    },
  });
  const { outcome, submit, reset } = useLeadSubmit<PartnerApplicationInput>(
    "/api/partner-application",
    setError,
  );

  if (outcome.state === "success") {
    return (
      <SuccessPanel
        title="Thanks! We've got your details."
        message={outcome.message}
        nextSteps="A co-founder will call or WhatsApp you within a couple of days. If you named a business, we'll reach out to them and keep you posted."
        resetLabel="Send another"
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
      `Name: ${v.fullName ?? ""}`,
      `Email: ${v.email ?? ""}`,
      `Phone: ${v.phone ?? ""}`,
      `Area: ${v.location ?? ""}`,
      `What I do: ${v.profession ?? ""}`,
      `Business to refer: ${v.referral ?? ""}`,
      `Message: ${v.message ?? ""}`,
    ].join("\n");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) =>
        submit(values as PartnerApplicationInput),
      )}
      className="relative space-y-6"
      aria-describedby="ptn-required-note"
    >
      <p id="ptn-required-note" className="text-sm text-ink-500">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="ptn-name"
          label="Full name"
          required
          autoComplete="name"
          registration={register("fullName")}
          error={errors.fullName}
        />
        <TextField
          id="ptn-email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          registration={register("email")}
          error={errors.email}
        />
        <TextField
          id="ptn-phone"
          label="Phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          hint="Include the country code, e.g. +91 98765 43210."
          registration={register("phone")}
          error={errors.phone}
        />
        <TextField
          id="ptn-location"
          label="Area and city"
          required
          placeholder="e.g. Rajouri Garden, Delhi"
          autoComplete="address-level2"
          registration={register("location")}
          error={errors.location}
        />
        <SelectField
          id="ptn-profession"
          label="What do you do?"
          required
          options={partnerProfessions}
          registration={register("profession")}
          error={errors.profession}
        />
        <TextareaField
          id="ptn-referral"
          label="A business you'd like to refer"
          placeholder="Name, area and owner's number, if you have it"
          registration={register("referral")}
          error={errors.referral}
          className="sm:col-span-2"
        />
        <TextareaField
          id="ptn-message"
          label="Anything else?"
          registration={register("message")}
          error={errors.message}
          className="sm:col-span-2"
        />
      </div>

      <HoneypotField registration={register("website")} />

      <CheckboxField
        id="ptn-consent"
        registration={register("consent")}
        error={errors.consent}
        label={
          <>
            I agree that SpotVibe may store my details and contact me about
            the partner program, as described in the{" "}
            <Link
              href="/privacy"
              className="font-semibold text-mint-700 underline underline-offset-2"
            >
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
          mailtoSubject="SpotVibe partner sign-up"
          mailtoBody={summary}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send aria-hidden /> Become a partner
          </>
        )}
      </Button>
    </form>
  );
}
