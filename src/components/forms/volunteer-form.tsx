"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { availabilityOptions, volunteerRoles } from "@/lib/forms/options";
import {
  volunteerApplicationSchema,
  type VolunteerApplication,
  type VolunteerApplicationInput,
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

export function VolunteerForm({ fallback }: { fallback: FallbackContact }) {
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    reset: resetForm,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerApplicationInput, unknown, VolunteerApplication>({
    resolver: zodResolver(volunteerApplicationSchema),
    mode: "onTouched",
    defaultValues: {
      phone: "+91 ",
      website: "",
      consent: false as unknown as true,
    },
  });
  const { outcome, submit, reset } = useLeadSubmit<VolunteerApplicationInput>(
    "/api/volunteer-application",
    setError,
  );

  if (outcome.state === "success") {
    return (
      <SuccessPanel
        title="You're in! We've got your details."
        message={outcome.message}
        nextSteps="One of our co-founders will call or WhatsApp you within a few days to plan your first task."
        resetLabel="Sign up someone else"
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
      `College/occupation: ${v.occupation ?? ""}`,
      `Wants to help with: ${v.role ?? ""}`,
      `Availability: ${v.availability ?? ""}`,
      `Camera: ${v.camera ?? ""}`,
      `Why: ${v.motivation ?? ""}`,
    ].join("\n");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) =>
        submit(values as VolunteerApplicationInput),
      )}
      className="relative space-y-6"
      aria-describedby="vol-required-note"
    >
      <p id="vol-required-note" className="text-sm text-ink-500">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="vol-name"
          label="Full name"
          required
          autoComplete="name"
          registration={register("fullName")}
          error={errors.fullName}
        />
        <TextField
          id="vol-email"
          label="Email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          registration={register("email")}
          error={errors.email}
        />
        <TextField
          id="vol-phone"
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
          id="vol-location"
          label="Area and city"
          required
          placeholder="e.g. Rajouri Garden, Delhi"
          autoComplete="address-level2"
          registration={register("location")}
          error={errors.location}
        />
        <TextField
          id="vol-occupation"
          label="College or occupation"
          required
          placeholder="e.g. DU student, B.Com 2nd year"
          registration={register("occupation")}
          error={errors.occupation}
        />
        <SelectField
          id="vol-role"
          label="How would you like to help?"
          required
          options={volunteerRoles}
          registration={register("role")}
          error={errors.role}
        />
        <SelectField
          id="vol-availability"
          label="Availability"
          required
          options={availabilityOptions}
          registration={register("availability")}
          error={errors.availability}
        />
        <TextField
          id="vol-social"
          label="Instagram or LinkedIn"
          type="url"
          inputMode="url"
          placeholder="https://"
          registration={register("socialUrl")}
          error={errors.socialUrl}
        />
        <TextField
          id="vol-camera"
          label="Your 360° camera (if you have one)"
          placeholder="e.g. Insta360 X4"
          hint="Needed only for the shoot-with-your-own-camera role."
          registration={register("camera")}
          error={errors.camera}
          className="sm:col-span-2"
        />
        <TextareaField
          id="vol-why"
          label="Why do you want to volunteer with SpotVibe?"
          required
          placeholder="A line or two is enough"
          registration={register("motivation")}
          error={errors.motivation}
          className="sm:col-span-2"
        />
      </div>

      <HoneypotField registration={register("website")} />

      <CheckboxField
        id="vol-consent"
        registration={register("consent")}
        error={errors.consent}
        label={
          <>
            I agree that SpotVibe may store my details and contact me about
            volunteering, as described in the{" "}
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
          mailtoSubject="SpotVibe volunteer sign-up"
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
            <Send aria-hidden /> Sign me up
          </>
        )}
      </Button>
    </form>
  );
}
