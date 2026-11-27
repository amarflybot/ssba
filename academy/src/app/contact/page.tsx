import Link from "next/link";
import { PageIntro, SectionLabel } from "@/components/shared";
import EnquiryForm from "@/components/enquiry-form";
import Icon from "@/components/icon";
import { academy, whatsappLink } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Contact SSBA",
  "Ask about badminton coaching, fees, centres and trial sessions at Sumit Sadamate Badminton Academy, Pune.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S TALK BADMINTON"
        title="Good things start with hello."
        description="A question about coaching, a programme, or the centre nearest you? We’re here to help you find your next step."
      />
      <section className="container contact-layout">
        <div>
          <SectionLabel>TALK TO THE TEAM</SectionLabel>
          <a className="contact-option" href={academy.phoneHref}>
            <Icon name="phone" />
            <span>
              Give us a call<strong>{academy.phone}</strong>
            </span>
            <Icon />
          </a>
          <a
            className="contact-option"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="send" />
            <span>
              Send us a message<strong>Chat on WhatsApp</strong>
            </span>
            <Icon />
          </a>
          <a className="contact-option" href={`mailto:${academy.email}`}>
            <Icon name="mail" />
            <span>
              Write to us<strong>{academy.email}</strong>
            </span>
            <Icon />
          </a>
          <div className="contact-address">
            <h2>Your side of Pune.</h2>
            <p>
              Find us in Dhanori, Kharadi, Wagholi and Mundhwa. Arrange your
              visit with the team before heading over.
            </p>
            <Link className="text-link" href="/centres">
              Find a centre <Icon />
            </Link>
          </div>
        </div>
        <div className="form-panel">
          <div className="form-panel-title">
            <h2>What’s on your mind?</h2>
            <span>GENERAL ENQUIRY</span>
          </div>
          <EnquiryForm type="general" />
        </div>
      </section>
    </>
  );
}
