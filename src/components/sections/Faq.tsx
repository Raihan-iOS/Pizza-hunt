import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { faqs } from "@/data/content"

export function Faq() {
  return (
    <section id="faq" className="section-pad border-t border-white/5 bg-black/20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-display text-xs tracking-[0.24em] text-ember uppercase">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide uppercase md:text-5xl">
            Before you hunt
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Delivery windows, payments, coverage, and how we customize every pie.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-display text-base tracking-wide uppercase md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
