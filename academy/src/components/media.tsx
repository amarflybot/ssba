"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/deployment";
import Icon from "./icon";
export const reels = [
  {
    src: "/videos/mugdha-introduction.mp4",
    poster: "/images/instagram/mugdha-agrey-confirmed.jpg",
    title: "Meet Coach Mugdha Agrey.",
    summary:
      "Mugdha introduces her journey from international badminton to helping new players build their game.",
    url: "https://www.instagram.com/reel/DINmpKoogWq/",
    credit: "@mugdha_agrey",
    duration: "0:14",
  },

  {
    src: "/videos/ssba-training.mp4",
    poster: "/images/instagram/ssba-training-poster.jpg",
    title: "The work behind the game.",
    summary:
      "A look inside a real SSBA training session: movement, rallies and repeated practice on court.",
    url: "https://www.instagram.com/ssbatheacademy/reel/DgNMDSQoAda/",
    credit: "@ssbatheacademy × @mugdha_agrey",
    duration: "0:10",
  },
  {
    src: "/videos/mugdha-coaching.mp4",
    poster: "/images/instagram/mugdha-coaching-poster.jpg",
    title: "Train for the whole match.",
    summary:
      "Coach Mugdha explains why young tournament players need conditioning that supports their game through the final rallies.",
    url: "https://www.instagram.com/mugdha_agrey/reel/DgAiRBAxmVR/",
    credit: "@mugdha_agrey × @ssbatheacademy",
    duration: "0:32",
  },
];
export function HeroMedia() {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  return (
    <>
      <div className="hero-media">
        <Image
          src={assetPath("/images/instagram/ssba-training-poster.jpg")}
          alt="Badminton players practising on court at SSBA"
          fill
          priority
          sizes="(max-width: 700px) 100vw, 52vw"
        />
        <div className="hero-image-shade" />
        <span className="hero-image-label">
          <span /> REAL TRAINING. REAL PROGRESS.
        </span>
        <button
          ref={button}
          className="watch-button"
          onClick={() => dialog.current?.showModal()}
        >
          <span className="play-icon">▶</span>
          <span>
            Step onto our court<small>Watch SSBA in action · 10 sec</small>
          </span>
          <Icon />
        </button>
        <div className="hero-photo-credit">SSBA × Coach Mugdha</div>
      </div>
      <dialog
        ref={dialog}
        className="lightbox video-dialog"
        aria-label="SSBA training video"
        onClose={() => {
          video.current?.pause();
          button.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="lightbox-inner">
          <button
            className="lightbox-close icon-button"
            aria-label="Close training video"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
          <video
            ref={video}
            controls
            playsInline
            preload="none"
            poster={assetPath("/images/instagram/ssba-training-poster.jpg")}
            src={assetPath("/videos/ssba-training.mp4")}
            aria-label="A ten-second look at badminton training at SSBA"
          />
          <p>
            {
              "A look inside an SSBA training session: movement, rallies and repeated practice on court."
            }
          </p>
          <a
            className="text-link"
            href={"https://www.instagram.com/ssbatheacademy/reel/DgNMDSQoAda/"}
            target="_blank"
            rel="noreferrer"
          >
            Original reel · {"@ssbatheacademy × @mugdha_agrey"}
            <Icon />
          </a>
        </div>
      </dialog>
    </>
  );
}
export function ReelGrid() {
  return (
    <div className="reel-grid">
      {reels.map((reel) => (
        <article className="reel-card" key={reel.src}>
          <video
            controls
            playsInline
            preload="none"
            poster={assetPath(reel.poster)}
            src={assetPath(reel.src)}
            aria-label={reel.title}
          />
          <div>
            <span className="reel-duration">
              FROM THE COURT · {reel.duration}
            </span>
            <h3>{reel.title}</h3>
            <p>{reel.summary}</p>
            <a
              href={reel.url}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              {reel.credit}
              <Icon name="instagram" size={17} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
