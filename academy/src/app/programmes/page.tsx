import Link from "next/link";
import { PageIntro, SectionLabel, Photo, TrialCTA } from "@/components/shared";
import Icon from "@/components/icon";
import { programmes } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Training programmes",
  "Beginner, intermediate, advanced and weekend badminton coaching at SSBA in Pune. Find a programme for your starting point.",
  "/programmes",
);
export default function Programmes() {
  return (
    <>
      <PageIntro
        eyebrow="A PATH FOR EVERY PLAYER"
        title="Start here. Go further."
        description="Your goals are your own. Your training should meet you where you are. Explore four ways to make badminton part of your life."
      />
      <section className="container programmes-list">
        {programmes.map((p, i) => (
          <article className="programme-detail" id={p.id} key={p.id}>
            <Photo src={p.image} alt={p.imageAlt} />
            <div>
              <SectionLabel>
                0{i + 1} / {p.label}
              </SectionLabel>
              <h2>
                {p.name}
                <em>{p.word}</em>
              </h2>
              <p>{p.description}</p>
              <ul className="check-list">
                {p.skills.map((s) => (
                  <li key={s}>
                    <Icon name="check" />
                    {s}
                  </li>
                ))}
              </ul>
              <dl className="programme-info">
                <div>
                  <dt>A GOOD FIT FOR</dt>
                  <dd>{p.audience}</dd>
                </div>
                <div>
                  <dt>MAKE IT A ROUTINE</dt>
                  <dd>{p.days}</dd>
                </div>
              </dl>
              <div className="detail-actions">
                <Link className="button" href={`/trial?programme=${p.id}`}>
                  Try this programme <Icon />
                </Link>
                <Link className="text-link" href="/fees">
                  View fee guide <Icon />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="container note-banner">
        <Icon name="users" size={35} />
        <div>
          <h3>Not sure which level is yours?</h3>
          <p>
            You don’t have to decide alone. Tell us about your experience and
            let the coach help you find the right starting point.
          </p>
        </div>
        <Link href="/trial" className="text-link">
          Talk to a coach <Icon />
        </Link>
      </section>
      <TrialCTA />
    </>
  );
}
