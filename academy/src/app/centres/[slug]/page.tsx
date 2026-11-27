import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/icon";
import { SectionLabel, TrialCTA } from "@/components/shared";
import { centres, academy } from "@/lib/content";
import { pageMeta, siteUrl } from "@/lib/seo";
export function generateStaticParams() {
  return centres.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = centres.find((c) => c.slug === slug);
  return c
    ? pageMeta(
        `Badminton coaching in ${c.area} - ${c.name}`,
        `Explore SSBA coaching at ${c.name}, ${c.address}. See directions and request a free trial.`,
        `/centres/${slug}`,
      )
    : {};
}
export default async function Centre({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = centres.find((c) => c.slug === slug);
  if (!c) notFound();
  return (
    <>
      <section className="container centre-detail-intro">
        <Link href="/centres" className="breadcrumb">
          <Icon name="back" size={16} />
          All centres
        </Link>
        <SectionLabel>SSBA / {c.area.toUpperCase()}</SectionLabel>
        <h1>{c.name}</h1>
        <p>{c.address}</p>
      </section>
      <section className="container centre-detail-grid">
        <div>
          <div
            className="court-illustration"
            aria-label={`SSBA coaching at ${c.name}`}
          >
            <div className="drawn-court">
              <i />
              <i />
              <i />
            </div>
            <span className="court-location">
              <Icon name="pin" size={28} />
              {c.area}
              <small>PUNE, MAHARASHTRA</small>
            </span>
            <span className="court-caption">YOUR SIDE OF THE COURT.</span>
          </div>
          <div className="centre-location-info">
            <h2>Find your way here.</h2>
            <p>{c.detail}</p>
            <a
              href={c.maps}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Open exact location in Google Maps <Icon />
            </a>
          </div>
        </div>
        <aside className="centre-booking">
          <span className="location-tag">
            <Icon name="pin" size={14} />
            {c.area}
          </span>
          <h2>
            Make this
            <br />
            <em>your court.</em>
          </h2>
          <p>Meet the team and find a suitable batch at {c.name}.</p>
          <div className="schedule-row">
            <Icon name="clock" />
            <div>
              <span>Morning coaching window</span>
              <strong>{c.morning}</strong>
            </div>
          </div>
          <div className="schedule-row">
            <Icon name="clock" />
            <div>
              <span>Evening coaching window</span>
              <strong>{c.evening}</strong>
            </div>
          </div>
          <Link href={`/trial?centre=${c.slug}`} className="button">
            Request a trial here <Icon />
          </Link>
          <a href={academy.phoneHref} className="centre-call">
            <Icon name="phone" size={16} />
            {academy.phone}
          </a>
          <p className="section-note">
            Batch days, age groups, fees and session times are confirmed by the
            academy. Please arrange your visit in advance.
          </p>
        </aside>
      </section>
      <section className="container note-banner">
        <Icon name="target" size={34} />
        <div>
          <h3>Find the right programme.</h3>
          <p>
            From beginner foundations to advanced practice, your coach can help
            you choose.
          </p>
        </div>
        <Link className="text-link" href="/programmes">
          Explore programmes <Icon />
        </Link>
      </section>
      <TrialCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            name: `SSBA at ${c.name}`,
            url: `${siteUrl}/centres/${c.slug}`,
            telephone: academy.phone,
            address: {
              "@type": "PostalAddress",
              streetAddress: c.address,
              addressLocality: "Pune",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            hasMap: c.maps,
          }).replace(/</g, "\u003c"),
        }}
      />
    </>
  );
}
