"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { centres, programmes, academy, whatsappLink } from "@/lib/content";
import { validateEnquiry } from "@/lib/validation";
import Icon from "./icon";
import { assetPath, isStaticExport } from "@/lib/deployment";
import { enquiryWhatsAppLink } from "@/lib/enquiry-message";
type Props = {
  initialCentre?: string;
  initialProgramme?: string;
  type?: "trial" | "general" | "career" | "partnership";
};
export default function EnquiryForm({
  initialCentre = "",
  initialProgramme = "",
  type = "trial",
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{
    id?: string;
    notified: boolean;
    whatsappUrl: string;
  } | null>(null);
  const [failure, setFailure] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  const error = (name: string) =>
    errors[name] ? (
      <span id={`${name}-error`} className="field-error">
        {errors[name]}
      </span>
    ) : null;
  const field = (name: string) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    const f = new FormData(e.currentTarget);
    const body = {
      ...Object.fromEntries(f),
      consent: f.get("consent") === "on",
      type,
    };
    const valid = validateEnquiry(body);
    setFailure("");
    if (!valid.ok) {
      setErrors(valid.errors);
      const key = Object.keys(valid.errors)[0];
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLElement>(`[name="${key}"]`)?.focus(),
      );
      return;
    }
    setErrors({});
    if (isStaticExport) {
      setResult({
        notified: false,
        whatsappUrl: enquiryWhatsAppLink(valid.data),
      });
      requestAnimationFrame(() => status.current?.focus());
      return;
    }
    submitting.current = true;
    setBusy(true);
    try {
      const response = await fetch(assetPath("/api/enquiries"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(
          data.error || "We couldn’t save your request. Please try again.",
        );
      }
      setResult(data);
      requestAnimationFrame(() => status.current?.focus());
    } catch (err) {
      setFailure(
        err instanceof Error
          ? err.message
          : "Please try again or contact the team directly.",
      );
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={status}>
        <span className="success-mark">
          <Icon name="success" size={32} />
        </span>
        <p className="eyebrow">YOUR NEXT RALLY</p>
        <h2>
          {result.notified
            ? "Your request is with our team."
            : "One more step. Say hello."}
        </h2>
        <p>
          {result.notified
            ? "The academy has received your details. The team will get in touch to discuss a suitable batch and confirm availability."
            : isStaticExport
              ? "Your message is ready. Open WhatsApp and tap Send to share it with the academy. This website has not saved or sent your enquiry."
              : "Your details have been saved. Send your enquiry to the academy on WhatsApp to arrange the next step."}
        </p>
        <a
          className="button"
          href={result.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          {result.notified
            ? "Continue on WhatsApp"
            : "Send enquiry on WhatsApp"}
          <Icon name="send" />
        </a>
        <a className="success-call" href={academy.phoneHref}>
          Prefer a call? {academy.phone}
        </a>
        <div className="success-note">
          A trial is confirmed only after you agree on a time with the academy.
          {result.id && <span>Reference: {result.id.slice(0, 8)}</span>}
        </div>
        <button className="text-link" onClick={() => setResult(null)}>
          Make another enquiry <Icon name="right" />
        </button>
      </div>
    );
  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="enquiry-form"
      aria-label="Academy enquiry form"
    >
      <div className="form-heading">
        <span className="form-step">01 / YOUR DETAILS</span>
        <p>A few details. A better starting point.</p>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">
            Your name <span>*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Player or parent’s name"
            required
            maxLength={80}
            {...field("name")}
          />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="phone">
            Phone / WhatsApp <span>*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Your contact number"
            required
            maxLength={24}
            {...field("phone")}
          />
          {error("phone")}
        </div>
        <div className="field field-full">
          <label htmlFor="email">
            Email <span className="optional">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            {...field("email")}
          />
          {error("email")}
        </div>
      </div>
      <div className="form-heading second">
        <span className="form-step">02 / YOUR GAME</span>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="centre">
            Preferred centre <span>*</span>
          </label>
          <select
            id="centre"
            name="centre"
            defaultValue={
              centres.some((c) => c.slug === initialCentre) ? initialCentre : ""
            }
            required
            {...field("centre")}
          >
            <option value="" disabled>
              Select a centre
            </option>
            {centres.map((c) => (
              <option value={c.slug} key={c.slug}>
                {c.name} · {c.area}
              </option>
            ))}
            <option value="not-sure">Help me choose</option>
          </select>
          {error("centre")}
        </div>
        <div className="field">
          <label htmlFor="programme">
            Your level <span>*</span>
          </label>
          <select
            id="programme"
            name="programme"
            defaultValue={
              programmes.some((p) => p.id === initialProgramme)
                ? initialProgramme
                : ""
            }
            required
            {...field("programme")}
          >
            <option value="" disabled>
              Select a programme
            </option>
            {programmes.map((p) => (
              <option value={p.id} key={p.id}>
                {p.name}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          {error("programme")}
        </div>
        <div className="field field-full">
          <label htmlFor="preference">
            When suits you? <span>*</span>
          </label>
          <select
            id="preference"
            name="preference"
            defaultValue="flexible"
            {...field("preference")}
          >
            <option value="flexible">I’m flexible</option>
            <option value="weekday-morning">Weekday mornings</option>
            <option value="weekday-evening">Weekday evenings</option>
            <option value="weekend">Weekends</option>
          </select>
          {error("preference")}
        </div>
        <div className="field field-full">
          <label htmlFor="message">
            Anything you’d like us to know?{" "}
            <span className="optional">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            placeholder={
              type === "career"
                ? "Tell us about your coaching experience and availability."
                : type === "partnership"
                  ? "Tell us about your court, location and partnership idea."
                  : "Player’s age, experience, goals, or questions…"
            }
            rows={3}
            maxLength={1500}
            {...field("message")}
          />
          {error("message")}
        </div>
      </div>
      <div className="honey" aria-hidden="true">
        <label htmlFor="website">Leave this field blank</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="consent">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          {...field("consent")}
        />
        <label htmlFor="consent">
          SSBA may contact me about this enquiry by phone, WhatsApp or email.
          Read our <Link href="/privacy">privacy notice</Link>.
        </label>
      </div>
      {error("consent")}
      {error("form")}
      {failure && (
        <div className="form-alert" role="alert">
          {failure}{" "}
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            Contact us on WhatsApp
          </a>
        </div>
      )}
      <button className="button form-submit" type="submit" disabled={busy}>
        {busy
          ? "Saving your request…"
          : isStaticExport
            ? "Prepare WhatsApp enquiry"
            : type === "trial"
              ? "Request my free trial"
              : "Send my enquiry"}
        <Icon
          name={busy ? "loading" : "arrow"}
          className={busy ? "spin" : ""}
        />
      </button>
      <p className="form-footnote">
        {isStaticExport &&
          "Your details are shared only when you send the message in WhatsApp. "}
        {type === "trial"
          ? "Your trial time will be confirmed by the academy. No payment is collected here."
          : "Our team will help you with the next step. No payment is collected here."}
      </p>
    </form>
  );
}
