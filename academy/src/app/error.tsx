"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container not-found">
      <p className="eyebrow">LET’S TRY THAT AGAIN</p>
      <h1>A pause in play.</h1>
      <p>
        We couldn’t load this page. Please try again, or contact the academy
        directly.
      </p>
      <div className="detail-actions">
        <button className="button" onClick={reset}>
          Try again
        </button>
        <Link href="/contact" className="text-link">
          Contact SSBA
        </Link>
      </div>
    </section>
  );
}
