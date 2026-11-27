import Link from "next/link";
import { PageIntro, SectionLabel, Photo, TrialCTA } from "@/components/shared";
import Icon from "@/components/icon";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Our academy",
  "Get to know Sumit Sadamate Badminton Academy, our approach to coaching and our badminton community in Pune.",
  "/about",
);
export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="SUMIT SADAMATE BADMINTON ACADEMY"
        title="Built around the game. And you."
        description="A good academy helps you play better. A great sporting community gives you a reason to keep coming back."
      />
      <section className="container about-feature">
        <Photo
          src="/images/academy-team.jpg"
          alt="SSBA players and coaches together with certificates on court"
          priority
          sizes="100vw"
        />
        <div className="about-intro">
          <SectionLabel>WELCOME TO SSBA</SectionLabel>
          <h2>
            One academy.
            <br />
            <em>Many starting points.</em>
          </h2>
          <p>
            Some arrive with their first racket. Others arrive with a goal for
            their next match. At SSBA, we make space for both. Our beginner,
            intermediate, advanced and weekend programmes bring coaching closer
            to players across six Pune centres.
          </p>
        </div>
      </section>
      <section className="section container">
        <div className="section-head">
          <div>
            <SectionLabel>OUR APPROACH</SectionLabel>
            <h2>
              Better, one
              <br />
              <em>rally at a time.</em>
            </h2>
          </div>
          <p className="section-head-aside">
            The foundations stay the same, whatever your starting point: clear
            guidance, purposeful practice, and a love for getting on court.
          </p>
        </div>
        <div className="values-grid">
          {[
            [
              "01",
              "Learn the fundamentals.",
              "Good habits start early. Work on grip, movement and control before building the next layer of your game.",
            ],
            [
              "02",
              "Make practice count.",
              "Come back to the court, put ideas into play, and build consistency through regular sessions.",
            ],
            [
              "03",
              "Grow together.",
              "Find encouragement from your coaches and fellow players. Progress feels better when it’s shared.",
            ],
          ].map(([n, t, b]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="coach-section">
        <div className="container coach-grid">
          <Photo
            src="/images/instagram/mugdha-agrey-confirmed.jpg"
            alt="Coach Mugdha Agrey holding a racket on court in her introduction reel"
          />
          <div>
            <SectionLabel>OUR COACHES & LEADERSHIP</SectionLabel>
            <h2>
              On court with
              <br />
              <em>Mugdha Agrey.</em>
            </h2>
            <p>
              Head Coach Sumit Sadamate leads SSBA, working alongside Co-partner
              & Coach Mugdha Agrey. Mugdha’s international playing career
              includes a career-high world ranking of No. 59 in women’s singles.
            </p>
            <p>
              Together, they bring coaching and competitive playing experience
              to a community built around the game. Meet the people behind your
              practice, and ask the team about coaching at your preferred
              centre.
            </p>
            <div className="detail-actions">
              <Link href="/coaches" className="text-link">
                Meet Sumit & Mugdha <Icon />
              </Link>
              <Link href="/gallery#on-court" className="text-link">
                Watch the coaching reels <Icon />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="about-bottom">
          <h2>
            Come for the game.
            <br />
            <em>Stay for the people.</em>
          </h2>
          <Link href="/centres" className="button">
            Find your SSBA centre <Icon />
          </Link>
        </div>
      </section>
      <TrialCTA />
    </>
  );
}
