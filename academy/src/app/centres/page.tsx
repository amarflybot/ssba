import { PageIntro, TrialCTA } from "@/components/shared";
import { CentreExplorer } from "@/components/explore";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Our Pune centres",
  "Find SSBA badminton coaching in Dhanori, Kharadi, Wagholi and Mundhwa. Explore six centres, directions and coaching windows.",
  "/centres",
);
export default function Centres() {
  return (
    <>
      <PageIntro
        eyebrow="SIX CENTRES. ONE COMMUNITY."
        title="Your next game is closer."
        description="Dhanori, Kharadi, Wagholi or Mundhwa. Find a court near your everyday, then let’s find a batch that fits."
      />
      <section className="container section-no-top">
        <CentreExplorer />
        <p className="section-note">
          Times are published coaching windows, not individual class durations.
          Confirm your batch days, session time and availability before
          visiting.
        </p>
      </section>
      <TrialCTA />
    </>
  );
}
