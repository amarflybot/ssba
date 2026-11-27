import Link from "next/link";
import { PageIntro, SectionLabel, TrialCTA } from "@/components/shared";
import { FeeGuide } from "@/components/explore";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Coaching fee guide",
  "Compare SSBA’s published coaching fee guide for beginner, intermediate, advanced and weekend programmes. Confirm current fees with the team.",
  "/fees",
);
export default function Fees() {
  return (
    <>
      <PageIntro
        eyebrow="PLAN YOUR PRACTICE"
        title="A programme. A routine. A plan."
        description="Explore the published fee guide, choose how often you’d like to train, and speak with the academy about the current fee at your centre."
      />
      <section className="container section-no-top">
        <FeeGuide />
      </section>
      <section className="fees-check-section">
        <div className="container fees-check-grid">
          <div>
            <SectionLabel>BEFORE YOU JOIN</SectionLabel>
            <h2>
              Let’s make
              <br />
              <em>everything clear.</em>
            </h2>
            <p>
              The best training plan is one you understand. Confirm these
              details with the academy before enrolling.
            </p>
            <Link href="/contact" className="text-link">
              Ask about fees <Icon />
            </Link>
          </div>
          <ol className="number-list">
            {[
              "The billing period and total amount payable",
              "How long each session lasts",
              "Your weekly training days and batch timing",
              "Equipment, admission charges and other inclusions",
              "Any applicable cancellation or makeup-session terms",
            ].map((s, i) => (
              <li key={s}>
                <span>0{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <TrialCTA />
    </>
  );
}
