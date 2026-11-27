import { PageIntro, SectionLabel } from "@/components/shared";
import EnquiryForm from "@/components/enquiry-form";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Partner with SSBA",
  "Own a badminton court in Pune? Explore coaching and facility partnership opportunities with SSBA.",
  "/partnership",
);
export default function Partnership() {
  return (
    <>
      <PageIntro
        eyebrow="MORE COURTS. MORE POSSIBILITIES."
        title="Let’s grow the game together."
        description="If you own or manage a badminton facility in Pune, let’s explore how SSBA coaching could become part of your court’s story."
      />
      <section className="container contact-layout">
        <div>
          <SectionLabel>A SHARED LOVE FOR THE GAME</SectionLabel>
          <h2>
            Your space.
            <br />
            <em>Our shared ambition.</em>
          </h2>
          <p>
            Bring purposeful badminton coaching to more neighbourhoods. We’re
            open to discussing training batches, facility partnerships and
            opportunities that work for your venue.
          </p>
          <ul className="check-list">
            <li>
              <Icon name="check" />
              Coaching and batch-management discussions
            </li>
            <li>
              <Icon name="check" />
              Community and player development
            </li>
            <li>
              <Icon name="check" />
              Partnership terms shaped around your facility
            </li>
          </ul>
          <p>
            Tell us your location, court setup and what you have in mind. There
            are no standard terms or returns promised here; we’ll discuss the
            fit together.
          </p>
        </div>
        <div className="form-panel">
          <div className="form-panel-title">
            <h2>Tell us about your court.</h2>
            <span>PARTNERSHIP ENQUIRY</span>
          </div>
          <EnquiryForm type="partnership" />
        </div>
      </section>
    </>
  );
}
