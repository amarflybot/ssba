import Link from "next/link";
import Icon from "@/components/icon";
import { SectionLabel, Photo, TrialCTA } from "@/components/shared";
import { CentreExplorer, GalleryGrid } from "@/components/explore";
import { HeroMedia } from "@/components/media";
import { programmes, faqs, academy } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <SectionLabel light>BADMINTON COACHING IN PUNE</SectionLabel>
            <h1>
              YOUR GAME.
              <br />
              <em>NEXT LEVEL.</em>
            </h1>
            <p>
              From your first rally to your next challenge.
              <br className="desktop-break" /> Find the coaching, the
              confidence, and the community to get you there.
            </p>
            <div className="hero-actions">
              <Link href="/trial" className="button button-yellow">
                Find your first session <Icon />
              </Link>
              <Link href="/programmes" className="hero-secondary">
                Explore programmes <Icon name="right" size={18} />
              </Link>
            </div>
            <div className="hero-reassurance">
              <span>
                <Icon name="check" size={15} />
                All ages & skill levels
              </span>
              <span>
                <Icon name="check" size={15} />A free trial to start
              </span>
            </div>
            <div className="hero-baseline">
              <span>
                SUMIT SADAMATE
                <br />
                BADMINTON ACADEMY
              </span>
              <svg
                width="72"
                height="25"
                viewBox="0 0 72 25"
                aria-hidden="true"
              >
                <path
                  d="M1 24 24 1h24L25 24m12 0L60 1h11"
                  fill="none"
                  stroke="currentColor"
                />
              </svg>
            </div>
          </div>
          <HeroMedia />
        </div>
      </section>
      <div className="intro-strip">
        <div className="container intro-strip-inner">
          <p>
            A place for your
            <br />
            <b>love of the game.</b>
          </p>
          <div>
            <strong>06</strong>
            <span>
              Centres across
              <br />
              Pune
            </span>
          </div>
          <div>
            <strong>04</strong>
            <span>
              Ways to train.
              <br />
              One that fits you.
            </span>
          </div>
          <div className="strip-note">
            <Icon name="heart" size={27} />
            <span>
              Start where you are.
              <br />
              We’ll take it from there.
            </span>
          </div>
        </div>
      </div>
      <section className="section container">
        <div className="section-head">
          <div>
            <SectionLabel>FIND YOUR STARTING POINT</SectionLabel>
            <h2>
              Different goals.
              <br />
              <em>Same court.</em>
            </h2>
          </div>
          <div className="section-head-aside">
            <p>
              Picking up a racket for the first time or ready to push further?
              There’s a place for you here.
            </p>
            <Link href="/programmes" className="text-link">
              All our programmes <Icon />
            </Link>
          </div>
        </div>
        <div className="programme-grid">
          {programmes.slice(0, 3).map((p, i) => (
            <article
              className={`programme-card programme-${p.color}`}
              key={p.id}
            >
              <div className="programme-card-top">
                <span>
                  0{i + 1} / {p.label}
                </span>
                <Icon
                  name={i === 0 ? "target" : i === 1 ? "steps" : "trophy"}
                  size={25}
                />
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="programme-card-bottom">
                <span>{p.days}</span>
                <Link
                  href={`/programmes#${p.id}`}
                  aria-label={`Explore ${p.name} coaching`}
                >
                  <Icon />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="weekend-note">
          <span>
            <Icon name="calendar" />A busy week shouldn’t get in the way of a
            good game.
          </span>
          <Link href="/programmes#weekend">
            Meet our weekend batch <Icon />
          </Link>
        </div>
      </section>
      <section className="story-section">
        <div className="container story-grid">
          <div className="story-photos">
            <Photo
              src="/images/instagram/mugdha-agrey-confirmed.jpg"
              alt="Coach Mugdha Agrey holding a racket on a badminton court"
            />
            <span className="photo-stamp">
              MORE THAN
              <br />
              <b>A GAME.</b>
              <Icon name="plus" size={32} />
            </span>
            <span className="photo-source">From @mugdha_agrey</span>
          </div>
          <div className="story-copy">
            <SectionLabel>THE SSBA WAY</SectionLabel>
            <h2>
              Good coaching.
              <br />
              Better habits.
              <br />
              <em>A game for life.</em>
            </h2>
            <p>
              We believe progress starts with showing up, getting the basics
              right, and enjoying the process.
            </p>
            <p>
              Head Coach Sumit Sadamate and Co-partner & Coach Mugdha Agrey lead
              a community where players of different ages and abilities learn,
              practise, and grow. One rally, one small breakthrough at a time.
            </p>
            <div className="coach-team-row">
              <Link href="/coaches#sumit">
                <Photo
                  src="/images/coaches/sumit-sadamate.jpg"
                  alt="Sumit Sadamate"
                  className="coach-avatar"
                  sizes="44px"
                />
                <span>
                  Sumit Sadamate<small>Head Coach</small>
                </span>
              </Link>
              <Link href="/coaches#mugdha">
                <Photo
                  src="/images/instagram/mugdha-agrey-confirmed.jpg"
                  alt="Mugdha Agrey"
                  className="coach-avatar"
                  sizes="44px"
                />
                <span>
                  Mugdha Agrey<small>Co-partner & Coach</small>
                </span>
              </Link>
              <Link href="/coaches#harshal">
                <span className="coach-avatar-initials" aria-hidden="true">
                  HN
                </span>
                <span>
                  Harshal Nikam<small>Coach</small>
                </span>
              </Link>
            </div>
            <div className="coach-highlight">
              <strong>59</strong>
              <span>
                Coach & co-partner Mugdha Agrey
                <br />
                <b>Career-high world ranking · Women’s singles</b>
              </span>
            </div>
            <div className="story-values">
              <span>
                <Icon name="target" />
                Coaching for your level
              </span>
              <span>
                <Icon name="users" />A supportive community
              </span>
              <span>
                <Icon name="steps" />
                Purpose in every practice
              </span>
            </div>
            <Link href="/coaches" className="text-link">
              Meet our coaches <Icon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container" id="centres">
        <div className="section-head">
          <div>
            <SectionLabel>CLOSER TO YOUR NEXT GAME</SectionLabel>
            <h2>
              Six centres.
              <br />
              <em>Your side of Pune.</em>
            </h2>
          </div>
          <div className="section-head-aside">
            <p>
              Less time in traffic. More time on court. Find a centre that fits
              into your everyday.
            </p>
            <Link href="/centres" className="text-link">
              Explore our centres <Icon />
            </Link>
          </div>
        </div>
        <CentreExplorer compact />
        <p className="section-note">
          Coaching windows shown. The team will confirm specific batches and
          availability.
        </p>
      </section>
      <section className="community-section">
        <div className="container">
          <div className="section-head">
            <div>
              <SectionLabel>THIS IS WHAT IT’S ABOUT</SectionLabel>
              <h2>
                Little victories.
                <br />
                <em>Lasting memories.</em>
              </h2>
            </div>
            <Link href="/gallery" className="text-link">
              Life at SSBA <Icon />
            </Link>
          </div>
          <GalleryGrid limit={3} />
          <div className="community-follow">
            <span>
              Practice days, proud moments, and everything in between.
            </span>
            <a href={academy.instagram} target="_blank" rel="noreferrer">
              <Icon name="instagram" size={18} />
              @ssbatheacademy <Icon size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="section container faq-grid">
        <div>
          <SectionLabel>A FEW THINGS YOU MIGHT WONDER</SectionLabel>
          <h2>
            Let’s clear
            <br />
            <em>the court.</em>
          </h2>
          <p>New to SSBA? Start here.</p>
          <Link href="/contact" className="text-link">
            Ask us anything <Icon />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.slice(0, 5).map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <Icon name="plus" size={19} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <TrialCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsOrganization",
            name: academy.name,
            url: siteUrl,
            sport: "Badminton",
            telephone: academy.phone,
            email: academy.email,
            areaServed: { "@type": "City", name: "Pune" },
            sameAs: [
              academy.instagram,
              "https://www.instagram.com/mugdha_agrey/",
            ],
          }).replace(/</g, "\u003c"),
        }}
      />
    </>
  );
}
