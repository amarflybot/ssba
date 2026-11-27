import { SectionLabel } from "@/components/shared";
import EnquiryForm from "@/components/enquiry-form";
import Icon from "@/components/icon";
import { academy, whatsappLink } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Request a free trial",
  "Take your first step onto an SSBA court. Choose a Pune centre and request a free badminton trial. Our team will confirm a suitable session.",
  "/trial",
);
export default async function Trial({
  searchParams,
}: {
  searchParams: Promise<{ centre?: string; programme?: string }>;
}) {
  const query = await searchParams;
  return (
    <section className="container enquiry-layout">
      <div className="enquiry-intro">
        <SectionLabel>YOUR FIRST RALLY STARTS HERE</SectionLabel>
        <h1>
          Curious?
          <br />
          <em>Get on court.</em>
        </h1>
        <p>
          Meet your coach, get a feel for the game, and find a programme that
          fits. Your first step is a free trial request.
        </p>
        <ol className="trial-steps">
          {[
            [
              "Tell us about your game.",
              "Choose a centre and share a few details.",
            ],
            [
              "Let’s find your fit.",
              "Speak with the team about your level and schedule.",
            ],
            [
              "See you on court.",
              "The academy confirms your trial date and time.",
            ],
          ].map(([t, d], i) => (
            <li key={t}>
              <span>0{i + 1}</span>
              <div>
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="enquiry-direct">
          <span>HAVE A QUESTION FIRST?</span>
          <a href={academy.phoneHref}>
            <Icon name="phone" size={18} />
            {academy.phone}
          </a>
          <a
            href={whatsappLink(
              "Hi SSBA! I would like to arrange a free badminton trial.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
      <div className="form-panel">
        <div className="form-panel-title">
          <h2>Let’s find your starting point.</h2>
          <span>FREE TRIAL REQUEST</span>
        </div>
        <EnquiryForm
          initialCentre={query.centre}
          initialProgramme={query.programme}
        />
      </div>
    </section>
  );
}
