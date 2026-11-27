import { PageIntro, SectionLabel, Photo } from "@/components/shared";
import EnquiryForm from "@/components/enquiry-form";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Coach with SSBA",
  "Interested in coaching badminton in Pune? Introduce yourself to SSBA and discuss coaching opportunities.",
  "/careers",
);
export default function Careers() {
  return (
    <>
      <PageIntro
        eyebrow="BUILD THE GAME WITH US"
        title="Pass it on. Make a difference."
        description="Love teaching the game as much as playing it? Tell us about your experience and the kind of coaching role you’re looking for."
      />
      <section className="container contact-layout">
        <div>
          <Photo
            className="career-photo"
            src="/images/academy-team.jpg"
            alt="SSBA coaches and players together at the academy"
          />
          <SectionLabel>COACH WITH SSBA</SectionLabel>
          <h2>
            Help someone find
            <br />
            <em>their game.</em>
          </h2>
          <p>
            We welcome conversations with badminton enthusiasts and coaches
            interested in full-time or part-time opportunities across Pune.
          </p>
          <p>
            Share your coaching or playing experience, preferred area and
            availability. The team will discuss current opportunities and
            requirements with you.
          </p>
        </div>
        <div className="form-panel">
          <div className="form-panel-title">
            <h2>Introduce yourself.</h2>
            <span>COACHING ENQUIRY</span>
          </div>
          <EnquiryForm type="career" />
        </div>
      </section>
    </>
  );
}
