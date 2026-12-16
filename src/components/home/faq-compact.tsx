import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/content/faqs";
import { faqJsonLd } from "@/lib/seo";

/** Short FAQ: one question per line, tap to open. Also published as FAQPage data. */
export function FaqCompact() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white py-20 lg:py-28">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
          Questions, answered.
        </h2>
        <div className="divide-y divide-midnight-900/10 border-y border-midnight-900/10">
          {faqs.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus aria-hidden className="size-5 shrink-0 text-mint-700 transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-5 leading-relaxed text-ink-500">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
