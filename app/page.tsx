import Ident from "@/components/Ident";
import { JsonLd, service } from "@/lib/jsonld";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Work from "@/components/sections/Work";
import ClientStory from "@/components/sections/ClientStory";
import Testimonials from "@/components/sections/Testimonials";
import ValueFraming from "@/components/sections/ValueFraming";
import Pricing from "@/components/sections/Pricing";
import Guarantee from "@/components/sections/Guarantee";
import FAQ from "@/components/sections/FAQ";
import FitCheck from "@/components/sections/FitCheck";
import ClosingCTA from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <>
      <JsonLd data={service} />
      <Ident />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TrustBar />
        <Problem />
        <HowItWorks />
        <Work />
        <ClientStory />
        <Testimonials />
        <ValueFraming />
        <Pricing />
        <Guarantee />
        <FAQ />
        <FitCheck />
        <ClosingCTA />
      </main>
    </>
  );
}
