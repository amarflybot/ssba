import { PageIntro, SectionLabel, TrialCTA } from "@/components/shared";
import { GalleryGrid } from "@/components/explore";
import { ReelGrid } from "@/components/media";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Life at SSBA",
  "Real training videos, player moments and academy photographs from SSBA and Coach Mugdha Agrey in Pune.",
  "/gallery",
);
export default function Gallery() {
  return (
    <>
      <PageIntro
        eyebrow="THE PEOPLE. THE PRACTICE. THE PROGRESS."
        title="A little more life on court."
        description="The training nobody sees. The little breakthroughs. The people who make it all worthwhile. This is our badminton community."
      />
      <section className="container section-no-top" id="on-court">
        <SectionLabel>WATCH US IN ACTION</SectionLabel>
        <h2 className="media-heading">
          Straight from <em>the court.</em>
        </h2>
        <ReelGrid />
      </section>
      <section className="community-section">
        <div className="container">
          <SectionLabel>MOMENTS THAT MATTER</SectionLabel>
          <h2 className="media-heading">
            More than <em>the score.</em>
          </h2>
          <GalleryGrid />
        </div>
      </section>
      <section className="container instagram-band">
        <div>
          <Icon name="instagram" size={30} />
          <h2>Keep up with the game.</h2>
        </div>
        <a
          className="text-link"
          href="https://www.instagram.com/ssbatheacademy/"
          target="_blank"
          rel="noreferrer"
        >
          @ssbatheacademy <Icon />
        </a>
        <a
          className="text-link"
          href="https://www.instagram.com/mugdha_agrey/"
          target="_blank"
          rel="noreferrer"
        >
          @mugdha_agrey <Icon />
        </a>
      </section>
      <TrialCTA />
    </>
  );
}
