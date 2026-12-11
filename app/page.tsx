import { JsonLd, service } from "@/lib/jsonld";
import Hero from "@/components/sections/Hero";
import ClientStory from "@/components/sections/ClientStory";
import Problem from "@/components/sections/Problem";
import MonthlyOutput from "@/components/sections/MonthlyOutput";
import HowItWorks from "@/components/sections/HowItWorks";
import Work from "@/components/sections/Work";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Guarantee from "@/components/sections/Guarantee";
import FitCheck from "@/components/sections/FitCheck";
import FAQ from "@/components/sections/FAQ";
import ClosingCTA from "@/components/sections/ClosingCTA";

/* order follows the rebuild plan: buyer + proof on screen one (Hero holds
   the labelled logos), the Yousef video on screen two, then the argument,
   the deliverables, the week, the work, the price, and the close */
export default function Home() {
  return (
    <>
      <JsonLd data={service} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ClientStory />
        <Problem />
        <MonthlyOutput />
        <HowItWorks />
        <Work />
        <Testimonials />
        <Pricing />
        <Guarantee />
        <FitCheck />
        <FAQ />
        <ClosingCTA />
      </main>
    </>
  );
}
