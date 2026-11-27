"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/deployment";
import { centres, gallery, programmes } from "@/lib/content";
import Icon from "./icon";
export function CentreExplorer({ compact = false }: { compact?: boolean }) {
  const [area, setArea] = useState("All centres");
  const [search, setSearch] = useState("");
  const shown = centres.filter(
    (c) =>
      (area === "All centres" || c.area === area) &&
      `${c.name} ${c.area} ${c.address}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <div className="centre-explorer">
      <div className="explore-toolbar">
        <div
          className="filter-tabs"
          role="group"
          aria-label="Filter centres by area"
        >
          {["All centres", "Dhanori", "Kharadi", "Wagholi", "Mundhwa"].map(
            (x) => (
              <button
                key={x}
                aria-pressed={area === x}
                onClick={() => setArea(x)}
              >
                {x}
              </button>
            ),
          )}
        </div>
        {!compact && (
          <input
            type="search"
            aria-label="Search centres"
            placeholder="Search a centre or area"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}
      </div>
      <div aria-live="polite" className="sr-only">
        {shown.length} centres shown
      </div>
      <div className="centre-grid">
        {shown.map((c) => (
          <article className="centre-card" key={c.slug}>
            <div className="centre-card-top">
              <span className="centre-number">{c.number}</span>
              <span className="location-tag">
                <Icon name="pin" size={13} />
                {c.area}
              </span>
            </div>
            <h3>
              <Link href={`/centres/${c.slug}`}>{c.name}</Link>
            </h3>
            <p>{c.landmark}</p>
            <div className="centre-times">
              <Icon name="clock" size={15} />
              <span>
                {c.morning} <span className="time-divider">/</span> {c.evening}
              </span>
            </div>
            <div className="centre-card-bottom">
              <Link href={`/centres/${c.slug}`}>
                Explore centre <Icon size={17} />
              </Link>
              <a
                href={c.maps}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${c.name} in Google Maps`}
              >
                Directions <Icon name="pin" size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && (
        <div className="empty-state">
          <Icon name="pin" size={32} />
          <h3>No centres match that search.</h3>
          <p>Try another area or reset to see all six Pune centres.</p>
          <button
            className="button"
            onClick={() => {
              setArea("All centres");
              setSearch("");
            }}
          >
            Show all centres <Icon name="right" />
          </button>
        </div>
      )}
    </div>
  );
}
export function FeeGuide() {
  const [days, setDays] = useState("3");
  return (
    <div className="fee-guide">
      <div className="fee-top">
        <div
          className="filter-tabs"
          role="group"
          aria-label="Sessions per week"
        >
          {["3", "5"].map((x) => (
            <button
              key={x}
              aria-pressed={days === x}
              onClick={() => setDays(x)}
            >
              {x} days / week
            </button>
          ))}
        </div>
        <span>Weekend option: 2 days / week</span>
      </div>
      <div className="fee-grid">
        {programmes.map((p) => (
          <article className="fee-card" key={p.id}>
            <span className="fee-type">
              {p.id === "weekend" ? "FLEXIBLE ROUTINE" : p.label}
            </span>
            <h3>{p.name}</h3>
            <div className="fee-amount">
              ₹
              {(p.prices[days === "3" ? 0 : 1] ?? p.prices[0]).toLocaleString(
                "en-IN",
              )}
            </div>
            <p>{p.id === "weekend" ? "2" : days} coached sessions per week</p>
            <Link href={`/trial?programme=${p.id}`} className="text-link">
              Ask about this batch <Icon size={17} />
            </Link>
          </article>
        ))}
      </div>
      <p className="fee-note">
        <Icon name="plus" size={16} />
        <span>
          Published fee guide. Please confirm the billing period, session
          length, inclusions and latest centre-specific price with the team
          before joining.
        </span>
      </p>
    </div>
  );
}
export function GalleryGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState("All moments");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const photos = (limit ? gallery.slice(0, limit) : gallery).filter(
    (x) => filter === "All moments" || x.category === filter,
  );
  const open = (i: number, el: HTMLButtonElement) => {
    setIndex(i);
    trigger.current = el;
    dialog.current?.showModal();
  };
  const close = () => {
    dialog.current?.close();
    trigger.current?.focus();
  };
  return (
    <>
      {!limit && (
        <div
          className="filter-tabs gallery-tabs"
          role="group"
          aria-label="Filter academy photographs"
        >
          {["All moments", "Academy life", "Player moments"].map((x) => (
            <button
              aria-pressed={filter === x}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className={`gallery-grid ${limit ? "gallery-preview" : ""}`}>
        {photos.map((p, i) => (
          <button
            className="gallery-tile"
            key={p.src}
            onClick={(e) => open(i, e.currentTarget)}
            aria-label={`Enlarge photo: ${p.alt}`}
          >
            <div className="gallery-photo">
              <Image
                src={assetPath(p.src)}
                alt={p.alt}
                fill
                sizes={
                  limit
                    ? "(max-width: 700px) 90vw, 33vw"
                    : "(max-width: 700px) 90vw, 33vw"
                }
              />
              <span className="gallery-expand">
                <Icon name="plus" />
              </span>
            </div>
            <span className="gallery-caption">
              {p.caption}
              <Icon size={17} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Academy photo viewer"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onClose={() => trigger.current?.focus()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setIndex((index + 1) % photos.length);
          if (e.key === "ArrowLeft")
            setIndex((index + photos.length - 1) % photos.length);
        }}
      >
        <div className="lightbox-inner">
          <button
            className="lightbox-close icon-button"
            autoFocus
            onClick={close}
            aria-label="Close photo viewer"
          >
            <Icon name="close" />
          </button>
          {photos[index] && (
            <>
              <img src={assetPath(photos[index].src)} alt={photos[index].alt} />
              <div className="lightbox-bottom">
                <button
                  className="icon-button"
                  onClick={() =>
                    setIndex((index + photos.length - 1) % photos.length)
                  }
                  aria-label="Previous photo"
                >
                  <Icon name="left" />
                </button>
                <p>
                  {photos[index].caption}
                  <span>
                    {index + 1} / {photos.length}
                  </span>
                </p>
                <button
                  className="icon-button"
                  onClick={() => setIndex((index + 1) % photos.length)}
                  aria-label="Next photo"
                >
                  <Icon name="next" />
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
