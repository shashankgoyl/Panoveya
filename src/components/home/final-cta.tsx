import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { primaryCta } from "@/content/navigation";
import { whatsappUrl } from "@/content/site";

export function FinalCta({
  title = "Ready to be seen in 360°?",
  description = "Tell us about your space. Message us on WhatsApp and we'll plan your shoot.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-midnight-900 bg-orbit-grid px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <LogoMark className="mx-auto size-12 text-white" />
          <h2 id="final-cta-heading" className="mx-auto mt-6 max-w-3xl text-3xl font-semibold sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">{description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={primaryCta.href} size="lg">
              {primaryCta.label}
              <ArrowRight aria-hidden />
            </ButtonLink>
            {whatsappUrl() && (
              <ButtonLink href={whatsappUrl()!} size="lg" variant="ghostLight" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
