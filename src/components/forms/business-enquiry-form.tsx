"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessTypes, servicesRequired, spaceSizes, timingOptions } from "@/lib/forms/options";
import {
  businessEnquirySchema,
  type BusinessEnquiry,
  type BusinessEnquiryInput,
} from "@/lib/forms/schemas";
import { CheckboxField, ChoiceField, HoneypotField, TextField, TextareaField } from "./fields";
import { SubmitAlert, SuccessPanel, type FallbackContact } from "./form-status";
import { useLeadSubmit } from "./use-lead-submit";

export function BusinessEnquiryForm({ fallback }: { fallback: FallbackContact }) {
  const [showExtras, setShowExtras] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset: resetForm,
    formState: { errors, isSubmitting },
  } = useForm<BusinessEnquiryInput, unknown, BusinessEnquiry>({
    resolver: zodResolver(businessEnquirySchema),
    mode: "onTouched",
    defaultValues: { phone: "", email: "", website: "", consent: false as unknown as true, packageInterest: "" },
  });
  const { outcome, submit, reset } = useLeadSubmit<BusinessEnquiryInput>("/api/enquiry", setError);

  if (outcome.state === "success") {
    return (
      <SuccessPanel
        title="Thanks! We've got your request."
        message={outcome.message}
        nextSteps="We'll message you on WhatsApp to plan your shoot."
        resetLabel="Send another request"
        onReset={() => {
          resetForm();
          reset();
          setShowExtras(false);
        }}
      />
    );
  }

  const summary = () => {
    const v = getValues();
    return [
      `Type of space: ${v.businessType ?? ""}`,
      `Needs: ${v.serviceRequired ?? ""}`,
      `Size: ${v.venueSize ?? ""}`,
      `When: ${v.timing ?? ""}`,
      `Name: ${v.name ?? ""}`,
      `Business: ${v.businessName ?? ""}`,
      `Area: ${v.location ?? ""}`,
      `WhatsApp: ${v.phone ?? ""}`,
      `Email: ${v.email ?? ""}`,
      `Note: ${v.message ?? ""}`,
    ].join("\n");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => submit(values as BusinessEnquiryInput))}
      className="relative space-y-8"
    >
      <ChoiceField
        id="enq-type"
        label="Type of space"
        required
        options={businessTypes}
        registration={register("businessType")}
        error={errors.businessType}
      />
      <ChoiceField
        id="enq-service"
        label="What do you need?"
        required
        options={servicesRequired}
        registration={register("serviceRequired")}
        error={errors.serviceRequired}
      />
      <ChoiceField
        id="enq-size"
        label="Size of the space"
        options={spaceSizes}
        registration={register("venueSize")}
        error={errors.venueSize}
      />
      <ChoiceField
        id="enq-when"
        label="When?"
        options={timingOptions}
        registration={register("timing")}
        error={errors.timing}
      />

      <div className="grid gap-5 border-t border-midnight-900/8 pt-8 sm:grid-cols-2">
        <TextField
          id="enq-name"
          label="Your name"
          required
          autoComplete="name"
          registration={register("name")}
          error={errors.name}
        />
        <TextField
          id="enq-business"
          label="Business name"
          required
          autoComplete="organization"
          registration={register("businessName")}
          error={errors.businessName}
        />
        <TextField
          id="enq-location"
          label="Area / city"
          required
          placeholder="e.g. Connaught Place, Delhi"
          autoComplete="address-level2"
          registration={register("location")}
          error={errors.location}
        />
        <TextField
          id="enq-phone"
          label="WhatsApp number"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="98765 43210"
          registration={register("phone")}
          error={errors.phone}
        />
      </div>

      {showExtras ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id="enq-email"
            label="Email"
            type="email"
            autoComplete="email"
            inputMode="email"
            registration={register("email")}
            error={errors.email}
          />
          <TextareaField
            id="enq-message"
            label="Note"
            placeholder="Anything we should know?"
            registration={register("message")}
            error={errors.message}
            className="sm:col-span-2"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowExtras(true)}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-mint-700 hover:text-mint-800"
        >
          <Plus aria-hidden className="size-4" /> Add email or a note
        </button>
      )}

      <HoneypotField registration={register("website")} />

      <CheckboxField
        id="enq-consent"
        registration={register("consent")}
        error={errors.consent}
        label={
          <>
            SpotVibe may contact me on WhatsApp, phone or email about this request (
            <Link href="/privacy" className="font-semibold text-mint-700 underline underline-offset-2">
              privacy policy
            </Link>
            ). <span className="text-red-700">*</span>
          </>
        }
      />

      <div aria-live="polite">
        <SubmitAlert
          outcome={outcome}
          fallback={fallback}
          mailtoSubject="Shoot request for SpotVibe"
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
            <Send aria-hidden /> Book my shoot
          </>
        )}
      </Button>
    </form>
  );
}
