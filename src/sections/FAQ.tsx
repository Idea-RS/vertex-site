import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Eyebrow, Framed, VRules } from '@/components/vx/primitives';
import { faqs } from '@/content/faq';

/** A page's FAQ: the items from docs/copy.md's numbered list, in the page's order. The copy gives no heading, so the eyebrow is the h2. */
export function FAQ({ index, items }: { index: string; items: number[] }) {
  const list = faqs(...items);
  return (
    <section className="relative pt-32 md:pt-44">
      <VRules />
      <div className="wrap relative z-[1] grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-12">
          <Eyebrow index={index} heading>FAQ</Eyebrow>
        </div>
        <Framed className="px-6 md:col-span-8 md:col-start-5 md:px-8">
          <Accordion type="single" collapsible defaultValue="q0">
            {list.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger><span className="text-[19px] leading-[1.3] tracking-[-0.02em]">{f.q}</span></AccordionTrigger>
                <AccordionContent><p className="t-body max-w-[58ch]">{f.a}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Framed>
      </div>
    </section>
  );
}
