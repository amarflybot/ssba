import Link from "next/link";
import Icon from "@/components/icon";
export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">A LITTLE OUT OF BOUNDS</p>
      <h1>
        Let’s get you
        <br />
        <em>back on court.</em>
      </h1>
      <p>That page isn’t here. Your next game still is.</p>
      <div className="detail-actions">
        <Link href="/" className="button">
          Back to the academy <Icon />
        </Link>
        <Link href="/centres" className="text-link">
          Find a centre <Icon />
        </Link>
      </div>
    </section>
  );
}
