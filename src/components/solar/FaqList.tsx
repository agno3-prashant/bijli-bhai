import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/content/faq";
import { useI18n } from "@/lib/i18n";

export function FaqList({ limit }: { limit?: number }) {
  const { t } = useI18n();
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;
  return (
    <Accordion type="single" collapsible className="border-t border-black/10">
      {items.map((item, index) => (
        <AccordionItem key={item.q.en} value={`faq-${index}`}>
          <AccordionTrigger className="py-4 text-left font-hind text-lg font-semibold leading-snug hover:no-underline">
            {t(item.q)}
          </AccordionTrigger>
          <AccordionContent className="text-base leading-relaxed text-mamta-ink/90">{t(item.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
