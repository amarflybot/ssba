import Link from "next/link";
import { PageIntro, Photo, SectionLabel, TrialCTA } from "@/components/shared";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Our coaches - Sumit, Mugdha & Harshal",
  "Meet the SSBA coaching team in Pune: Head Coach Sumit Sadamate, Co-partner & Coach Mugdha Agrey, and Coach Harshal Nikam.",
  "/coaches",
);
const rankingSource =
  "https://www.linkedin.com/posts/mugdha-agrey-056832178_career-badminton-sports-activity-6866391253114744832-_1p8";
export default function Coaches() {
  return (
    <>
      <PageIntro
        eyebrow="THE PEOPLE BEHIND YOUR PROGRESS"
        title="Experience on court. People in your corner."
        description="Meet Head Coach Sumit Sadamate, Co-partner & Coach Mugdha Agrey, and Coach Harshal Nikam. A coaching team for your next step on court."
      />
      <section className="container coach-profile sumit-profile" id="sumit">
        <div className="sumit-profile-photo">
          <Photo
            src="/images/coaches/sumit-sadamate.jpg"
            alt="Head Coach Sumit Sadamate standing beside a young player holding a trophy"
            priority
            sizes="(max-width:760px) 100vw, 45vw"
          />
          <span className="photo-source">Sumit Sadamate · Head Coach</span>
        </div>
        <div className="coach-profile-copy">
          <SectionLabel>HEAD COACH</SectionLabel>
          <h2>Sumit Sadamate</h2>
          <p className="coach-position">
            The name behind SSBA. The coach in your corner.
          </p>
          <p>
            Sumit Sadamate leads the coaching at the academy that carries his
            name. At SSBA, the focus is on helping players find a suitable
            starting point and build a regular, purposeful relationship with
            badminton.
          </p>
          <p>
            Whether you’re choosing a first batch for your child, returning to
            the game yourself, or looking for more structured training, speak
            with Sumit and the team about your goals.
          </p>
          <div className="coach-focus">
            <span>
              <Icon name="target" />
              Programme guidance
            </span>
            <span>
              <Icon name="users" />
              Player development
            </span>
            <span>
              <Icon name="steps" />
              Regular, purposeful practice
            </span>
          </div>
          <Link className="button" href="/trial">
            Meet the team on court <Icon />
          </Link>
        </div>
      </section>
      <section className="mugdha-profile-section">
        <article className="container coach-profile" id="mugdha">
          <div className="mugdha-profile-photo">
            <Photo
              src="/images/instagram/mugdha-agrey-confirmed.jpg"
              alt="Mugdha Agrey in a yellow shirt holding a badminton racket on court"
              sizes="(max-width:760px) 100vw, 45vw"
            />
            <a
              className="photo-source"
              href="https://www.instagram.com/reel/DINmpKoogWq/"
              target="_blank"
              rel="noreferrer"
            >
              From Mugdha’s introduction reel ↗
            </a>
            <div className="ranking-seal">
              <strong>59</strong>
              <span>
                CAREER-HIGH WORLD RANKING
                <br />
                WOMEN’S SINGLES
              </span>
            </div>
          </div>
          <div className="coach-profile-copy">
            <SectionLabel>CO-PARTNER & COACH</SectionLabel>
            <h2>Mugdha Agrey</h2>
            <p className="coach-position">
              International playing experience. Everyday coaching insight.
            </p>
            <p>
              A women’s singles player from Nagpur, Mugdha Agrey has competed
              internationally for India and reached a career-high BWF world
              ranking of No. 59. She now works alongside Head Coach Sumit
              Sadamate as SSBA’s co-partner and coach.
            </p>
            <p>
              Her playing record includes silver medals at the 2017 Lagos
              International Challenge and the 2019 Ghana International Series.
              Through her coaching content with SSBA, she shares the work behind
              performance: practice, movement, conditioning and match readiness.
            </p>
            <div className="coach-achievements">
              <div>
                <strong>59</strong>
                <span>
                  Career-high world rank
                  <br />
                  Women’s singles
                </span>
              </div>
              <div>
                <strong>2017</strong>
                <span>
                  Lagos International Challenge
                  <br />
                  Silver medal
                </span>
              </div>
              <div>
                <strong>2019</strong>
                <span>
                  Ghana International Series
                  <br />
                  Silver medal
                </span>
              </div>
            </div>
            <p className="ranking-context">
              No. 59 is a historical career high, not a current ranking. A
              November 2019 match report also records Mugdha at world No. 59 in
              women’s singles.
            </p>
            <div className="coach-source-links">
              <a href={rankingSource} target="_blank" rel="noreferrer">
                Mugdha’s career statement <Icon size={14} />
              </a>
              <a
                href="https://scroll.in/field/944462/india-international-challenge-badminton-ajay-mugdha-advance-hedge-kartikey-pull-off-upsets"
                target="_blank"
                rel="noreferrer"
              >
                2019 ranking report <Icon size={14} />
              </a>
            </div>
            <div className="detail-actions">
              <Link href="/gallery#on-court" className="text-link">
                Watch Mugdha’s coaching reel <Icon />
              </Link>
              <a
                href="https://www.instagram.com/mugdha_agrey/"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                @mugdha_agrey <Icon name="instagram" size={18} />
              </a>
            </div>
          </div>
        </article>
      </section>
      <section className="container section" aria-labelledby="harshal-name">
        <article className="coach-card" id="harshal">
          <span className="coach-card-avatar" aria-hidden="true">
            HN
          </span>
          <div>
            <SectionLabel>COACH</SectionLabel>
            <h2 id="harshal-name">Harshal Nikam</h2>
            <p>
              Harshal Nikam is part of the coaching team at Sumit Sadamate
              Badminton Academy, working alongside Head Coach Sumit Sadamate and
              Co-partner & Coach Mugdha Agrey.
            </p>
            <p>
              Ask the academy about coaching with Harshal at your preferred
              centre and find a batch that suits your goals and schedule.
            </p>
            <div className="detail-actions">
              <Link href="/trial" className="text-link">
                Ask about coaching <Icon />
              </Link>
              <a
                href="https://www.instagram.com/harshalnikam6272/"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                @harshalnikam6272 <Icon name="instagram" size={18} />
              </a>
            </div>
          </div>
        </article>
      </section>
      <section className="container section">
        <div className="about-bottom">
          <div>
            <SectionLabel>YOUR COACH. YOUR CENTRE.</SectionLabel>
            <h2>
              Find the right fit.
              <br />
              <em>Start a conversation.</em>
            </h2>
            <p className="coach-availability">
              Coaching assignments and batch timings vary by centre. Ask the
              team who will lead your session before arranging a visit.
            </p>
          </div>
          <Link className="button" href="/centres">
            Explore our centres <Icon />
          </Link>
        </div>
      </section>
      <TrialCTA />
    </>
  );
}
