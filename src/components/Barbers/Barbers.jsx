
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { barbers } from "../../data/barbers";
import { useLanguage } from "../../context/LanguageContext";
import "./Barbers.css";

gsap.registerPlugin(ScrollTrigger);

/* ========================================
   BARBER CARD
======================================== */

function BarberCard({ barber, index, labels }) {
  const [imageFailed, setImageFailed] = useState(false);

  const hasBooksy =
    barber.booksyUrl && barber.booksyUrl !== "#";

  const hasInstagram =
    barber.instagram && barber.instagram !== "#";

  return (
    <article className="barber-card">
      <div className="barber-card__image-wrapper">
        {!imageFailed && barber.image ? (
          <img
            className="barber-card__image"
            src={barber.image}
            alt={barber.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            className="barber-card__placeholder"
            aria-hidden="true"
          >
            <span>CASA DE FADES</span>
            <strong>{barber.name}</strong>
          </div>
        )}

        <span className="barber-card__number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="barber-card__content">
        <div className="barber-card__heading">
          <div>
            <span className="barber-card__role">
              {labels.role}
            </span>

            <h3>{barber.name}</h3>
          </div>

          {hasInstagram && (
            <a
              className="barber-card__instagram"
              href={barber.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${barber.name} Instagram`}
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          )}
        </div>

        <p className="barber-card__bio">
          {barber.bio || labels.bioPlaceholder}
        </p>

        {hasBooksy ? (
          <a
            className="barber-card__book"
            href={barber.booksyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {labels.book}
          </a>
        ) : (
          <span className="barber-card__book barber-card__book--pending">
            {labels.comingSoon}
          </span>
        )}
      </div>
    </article>
  );
}

/* ========================================
   BARBERS SECTION
======================================== */

function Barbers() {
  const { language } = useLanguage();
  const sectionRef = useRef(null);

  /* ========================================
     SCROLL ANIMATIONS
  ======================================== */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
  
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
  
      if (reduceMotion) return;
  
      // INTRO
      gsap.from(
        [
          ".barbers__eyebrow",
          ".barbers__heading",
          ".barbers__description",
        ],
        {
          y: 30,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".barbers__intro",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
  
      // BARBER CARDS
      gsap.from(".barber-card", {
        y: 35,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".barbers__grid",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
  
      // PORTRAIT SCALE
      gsap.from(".barber-card__image", {
        scale: 1.06,
        duration: 1.1,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".barbers__grid",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, section);
  
    return () => ctx.revert();
  }, []);
  

  /* ========================================
     TRANSLATIONS
  ======================================== */

  const labels =
    language === "es"
      ? {
          eyebrow: "EL EQUIPO",
          headingTop: "CONOCE A",
          headingBottom: "LOS BARBEROS.",
          intro:
            "Tres barberos. Diferentes estilos. El mismo compromiso con cada detalle.",
          role: "BARBERO",
          bioPlaceholder:
            "Próximamente conocerás más sobre este barbero.",
          book: "RESERVAR CITA",
          comingSoon: "RESERVAS PRÓXIMAMENTE",
        }
      : {
          eyebrow: "THE TEAM",
          headingTop: "MEET THE",
          headingBottom: "BARBERS.",
          intro:
            "Three barbers. Different styles. The same commitment to every detail.",
          role: "BARBER",
          bioPlaceholder:
            "More about this barber coming soon.",
          book: "BOOK AN APPOINTMENT",
          comingSoon: "BOOKING COMING SOON",
        };

  /* ========================================
     RENDER
  ======================================== */

  return (
    <section
      className="barbers"
      id="barbers"
      ref={sectionRef}
    >
      <div className="barbers__inner">
        <header className="barbers__intro">
          <div className="barbers__eyebrow">
            <span className="barbers__eyebrow-line" />
            <span>{labels.eyebrow}</span>
          </div>

          <div className="barbers__intro-grid">
            <h2 className="barbers__heading">
              {labels.headingTop}
              <br />
              <span>{labels.headingBottom}</span>
            </h2>

            <p className="barbers__description">
              {labels.intro}
            </p>
          </div>
        </header>

        <div className="barbers__grid">
          {barbers.map((barber, index) => (
            <BarberCard
              key={barber.id}
              barber={barber}
              index={index}
              labels={labels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Barbers;
