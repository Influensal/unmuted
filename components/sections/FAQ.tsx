import Link from "next/link";
import Reveal from "../Reveal";
import FAQAccordion from "../FAQAccordion";
import { FAQ_PREVIEW } from "@/data/faqData";
import { JsonLd, faqPage } from "@/lib/jsonld";

/* the five questions founders ask first, from the same data as /faq */
export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-ink pb-24 text-center sm:pb-36">
      <JsonLd data={faqPage(FAQ_PREVIEW, "/")} />
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">before you ask</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-5 max-w-2xl text-paper">
            The questions every founder asks.
          </h2>
        </Reveal>
        <div className="mx-auto mt-14 max-w-[760px]">
          <FAQAccordion items={FAQ_PREVIEW} defaultOpen={0} />
        </div>
        <Reveal delay={0.1}>
          <Link
            href="/faq"
            className="link-orange mt-10 inline-block text-fog transition-colors hover:text-paper"
          >
            See every question we get asked →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
