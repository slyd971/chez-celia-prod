"use client";

import { useEffect, useRef, useState } from "react";
import { events } from "@/content/celia";
import { SoundOffIcon, SoundOnIcon } from "./icons";

type Featured = (typeof events.featured)[number];

const pad = (n: number) => String(n).padStart(2, "0");

// Visuel d'un événement (4:5). Une vidéo est lue en boucle, sans son, quand
// elle est à l'écran (jamais avec prefers-reduced-motion : l'affiche reste).
function EventMedia({ item }: { item: Featured }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (!item.video) {
    return (
      <div className="event-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.poster} alt={item.alt} width={640} height={800} loading="lazy" />
      </div>
    );
  }

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <div className="event-media">
      <video
        ref={ref}
        src={item.video}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={item.alt}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      {item.sound && (
        <button
          type="button"
          className="vcard-sound"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? `Activer le son : ${item.name}` : `Couper le son : ${item.name}`}
        >
          {muted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      )}
    </div>
  );
}

export function Events() {
  return (
    <section className="events theme-light bg-ivory" id="evenements" aria-labelledby="events-heading">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <span className="eyebrow">{events.eyebrow}</span>
          <h2 id="events-heading" className="display section-title">
            {events.title}
          </h2>
          <p className="section-intro">{events.intro}</p>
        </div>

        {/* Événements phares : visuel 4:5 + chiffres clés */}
        <h3 className="block-label events-label" data-reveal>
          {events.featuredTitle}
        </h3>
        <ul className="events-grid">
          {events.featured.map((item, i) => (
            <li className="event-card" key={item.name} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <EventMedia item={item} />
              <h4 className="event-name display">{item.name}</h4>
              <ul className="event-facts">
                {item.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {item.note && <p className="event-note">{item.note}</p>}
            </li>
          ))}
        </ul>

        {/* Autres formats : liste éditoriale à filets */}
        <ul className="events-others">
          {events.others.map((item) => (
            <li key={item.name} data-reveal>
              <h4 className="event-other-name display">{item.name}</h4>
              {item.text && <p className="event-other-text">{item.text}</p>}
              {item.facts.length > 0 && (
                <ul className="event-facts">
                  {item.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Offre : même index éditorial que les compétences */}
        <h3 className="block-label events-label" data-reveal>
          {events.offerTitle}
        </h3>
        <ol className="events-offer">
          {events.offer.map((item, i) => (
            <li className="skill-cell" key={item.label} data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
              <span className="skill-num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <h4 className="skill-label">{item.label}</h4>
              <p className="skill-text">{item.text}</p>
            </li>
          ))}
        </ol>

        {/* Pour qui + tarifs */}
        <div className="events-footer" data-reveal>
          <div>
            <h3 className="block-label">{events.audienceTitle}</h3>
            <ul className="events-audience">
              {events.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="events-pricing">
            <p className="display">{events.pricing}</p>
            <a className="btn btn-primary" href={events.cta.href}>
              {events.cta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
