import Link from "next/link";
import { PageIntro } from "@/components/shared";
import { academy } from "@/lib/content";
import { isStaticExport } from "@/lib/deployment";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Privacy & your information",
  "How the SSBA website handles enquiry details and links to WhatsApp and Instagram.",
  "/privacy",
);
export default function Privacy() {
  return (
    <>
      <PageIntro
        eyebrow="YOUR INFORMATION"
        title="A little clarity goes a long way."
        description="This notice explains the enquiry features on this website. Please share only what the academy needs to help with your request."
      />
      <article className="container prose">
        <h2>What you share</h2>
        <p>
          Our forms ask for a name, phone number, preferred centre, programme
          and time preference. Email and an additional message are optional. We{" "}
          {isStaticExport
            ? "include the enquiry type in your prepared WhatsApp message."
            : "record the enquiry type, submission time and a reference number."}
        </p>
        <h2>Why we ask</h2>
        <p>
          Your details are used to discuss coaching, arrange a trial, or respond
          to the enquiry you choose to send. Submitting a request does not
          reserve a place or add you to an automatic marketing mailing list.
        </p>
        <h2>Storage and follow-up</h2>
        <p>
          {isStaticExport ? (
            <>
              Your form details are used in your browser to prepare a WhatsApp
              message. This website does not save the form or send it by email.
              You choose whether to open WhatsApp and send the message. After
              you send it, the academy manages the conversation in its WhatsApp
              account.
            </>
          ) : (
            <>
              Requests are stored privately by this website. When academy email
              notifications are enabled, the request is also sent to the
              academy’s enquiry address. The confirmation screen tells you
              whether to continue on WhatsApp. Website enquiry records older
              than 90 days are removed when new requests are processed. Messages
              in the academy’s email or WhatsApp account are managed separately
              by the academy.
            </>
          )}
        </p>
        <h2>WhatsApp and Instagram</h2>
        <p>
          These services have their own privacy practices. A WhatsApp enquiry
          link includes the details shown in your prepared message; it is sent
          only when you choose to send it in WhatsApp. Instagram links open the
          original posts or profiles. Photo and video files displayed here are
          hosted with this website, so no Instagram feed is loaded
          automatically.
        </p>
        <h2>Children’s enquiries</h2>
        <p>
          If you’re enquiring for a child, please use a parent or guardian’s
          contact details. Avoid sharing sensitive information in the message
          box.
        </p>
        <h2>Questions or deletion requests</h2>
        <p>
          Contact <a href={`mailto:${academy.email}`}>{academy.email}</a> or
          call <a href={academy.phoneHref}>{academy.phone}</a> about your
          information.
          {!isStaticExport && " Include your enquiry reference if you have it."}
        </p>
        <p>
          For coaching questions,{" "}
          <Link href="/contact">contact the academy</Link>.
        </p>
      </article>
    </>
  );
}
