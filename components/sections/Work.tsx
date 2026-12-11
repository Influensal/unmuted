import Section from "../Section";
import ReelGrid from "../ReelGrid";
import { REELS } from "@/data/reels";

export default function Work() {
  return (
    <Section
      id="work"
      width="wide"
      eyebrow="the work"
      title={
        <>
          Real videos from <span className="glow-word">founders we work with.</span>
        </>
      }
      lede="Filmed in one recorded hour. Cut, captioned and posted by us."
    >
      <ReelGrid reels={REELS} />
    </Section>
  );
}
