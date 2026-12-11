import Link from "next/link";
import Reveal from "../Reveal";
import Section from "../Section";
import FAQAccordion from "../FAQAccordion";
import { FAQ_PREVIEW } from "@/data/faqData";
import { JsonLd, faqPage } from "@/lib/jsonld";

/* the five questions founders ask first, from the same data as /faq */
export default function FAQ() {
  return (
    <Section id="faq" eyebrow="before you ask" title="The questions every founder asks.">
      <JsonLd data={faqPage(FAQ_PREVIEW, "/")} />
      <FAQAccordion items={FAQ_PREVIEW} defaultOpen={0} />
      <Reveal delay={0.1}>
        <Link href="/faq" className="link-orange mt-10 inline-block text-fog transition-colors hover:text-paper">
          See every question we get asked →
        </Link>
      </Reveal>
    </Section>
  );
}
