import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, HeartHandshake, Instagram, Linkedin, Mail, MessageCircle, Music2 } from "lucide-react";
import { SEO } from "../components/SEO";
import { organization } from "../config/organization";
import siteConfig from "../config/site_config.json";
import abboImage from "../assets/home-carousel/03-evento.webp";
import gamesImage from "../content/media/giochitavolo1.jpeg";
import "../styles/natale.css";

const email = "info@abboaps.org";
const heroImage = "/media/digital-heroes-hero.webp";
const digitalHeroesImage = `${import.meta.env.BASE_URL}media/digital-heroes-hero.webp`;

const slides = [
  {
    id: "digital-heroes",
    title: "Digital Heroes",
    age: "Età 9+",
    description: "Laboratori di informatica e consapevolezza digitale.",
    cta: "Vai ai laboratori",
    href: "https://digital-heroes.me",
    image: digitalHeroesImage,
    tone: "violet",
    alt: "Ragazzi durante un laboratorio di Digital Heroes",
  },
  {
    id: "giochi-da-tavolo",
    title: "Giochi da Tavolo",
    age: "Età 9+",
    description: "Serata giochi da tavolo, dalle 20:00 alle 22:00.",
    cta: "Più informazioni",
    href: `mailto:${email}?subject=${encodeURIComponent("Informazioni Giochi da tavolo")}`,
    image: gamesImage,
    tone: "orange",
    alt: "Un tavolo apparecchiato per giocare insieme",
  },
  {
    id: "abbo-aps",
    title: "ABBO APS",
    age: "",
    description: "Creiamo i momenti a cui vorresti tornare.",
    cta: "Diventa un Volontario",
    href: `mailto:${email}?subject=${encodeURIComponent("Richiesta di volontariato ABBO APS")}`,
    image: abboImage,
    tone: "brown",
    alt: "Persone riunite durante un'attività ABBO APS",
  },
] as const;

const nataleSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://abboaps.org/#/natale",
  name: "Natale da ABBO APS",
  description: "Una pagina speciale di Natale di ABBO APS: laboratori Digital Heroes, giochi da tavolo e volontariato.",
  url: "https://abboaps.org/#/natale",
  inLanguage: "it-IT",
  isPartOf: { "@id": "https://abboaps.org/#website" },
  about: { "@id": "https://abboaps.org/#organization" },
  mainEntity: {
    "@type": "ItemList",
    name: "Attività ABBO APS",
    itemListElement: slides.map((slide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: slide.title,
      description: `${slide.age ? `${slide.age} — ` : ""}${slide.description}`,
      url: slide.href.startsWith("http") ? slide.href : "https://abboaps.org/#/natale",
    })),
  },
  publisher: {
    "@type": "Organization",
    name: "ABBO APS",
    url: siteConfig.seo.url,
    email,
  },
};

function Snowfall() {
  return (
    <div className="natale-snowfall" aria-hidden="true">
      {Array.from({ length: 30 }, (_, index) => (
        <span
          key={index}
          className="natale-snowflake"
          style={{
            left: `${(index * 37) % 101}%`,
            animationDelay: `${(index % 9) * -0.8}s`,
            animationDuration: `${7 + (index % 6)}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Natale() {
  const reduceMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [introOpen, setIntroOpen] = useState(true);
  const [introText, setIntroText] = useState(reduceMotion ? "Buon Natale da ABBO APS." : "");
  const [introReady, setIntroReady] = useState(Boolean(reduceMotion));

  useEffect(() => {
    if (reduceMotion) {
      setIntroText("Buon Natale da ABBO APS.");
      setIntroReady(true);
      return undefined;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setIntroText("Buon Natale da ABBO APS.".slice(0, index));
      if (index >= "Buon Natale da ABBO APS.".length) {
        window.clearInterval(timer);
        setIntroReady(true);
      }
    }, 72);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    document.body.classList.toggle("natale-scroll-locked", introOpen);
    return () => document.body.classList.remove("natale-scroll-locked");
  }, [introOpen]);

  useEffect(() => {
    if (!introReady || reduceMotion) return undefined;
    const timer = window.setTimeout(() => setIntroOpen(false), 1500);
    return () => window.clearTimeout(timer);
  }, [introReady, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || introOpen) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % slides.length;
        carouselRef.current?.scrollTo({ left: next * carouselRef.current.clientWidth, behavior: "smooth" });
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [introOpen, reduceMotion]);

  const goToSlide = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setActiveIndex(next);
    carouselRef.current?.scrollTo({ left: next * carouselRef.current.clientWidth, behavior: "smooth" });
  };

  return (
    <main className="natale-page" aria-labelledby="natale-title">
      <SEO
        title="Natale da ABBO APS"
        description="Scopri il Natale di ABBO APS: laboratori Digital Heroes, giochi da tavolo e occasioni per diventare volontario."
        image={heroImage}
        url="/#/natale"
        jsonLd={nataleSchema}
      />

      <Snowfall />

      <h1 id="natale-title" className="natale-visually-hidden">Natale da ABBO APS</h1>

      <section className={`natale-intro ${introOpen ? "natale-intro--open" : ""}`} aria-hidden={!introOpen}>
        <img className="natale-intro__logo" src={`${import.meta.env.BASE_URL}logo_abbo_bianco.svg`} alt="ABBO APS" width="180" height="180" />
        <p className="natale-intro__typing" aria-live="polite">
          {introText}<span className="natale-caret" aria-hidden="true" />
        </p>
        <button
          className={`natale-intro__enter ${introReady ? "natale-intro__enter--ready" : ""}`}
          type="button"
          onClick={() => setIntroOpen(false)}
          tabIndex={introOpen ? 0 : -1}
        >
          Entra
          <ArrowUpRight size={18} aria-hidden="true" />
        </button>
      </section>

      <section id="attivita" className="natale-carousel" aria-label="Le attività di Natale di ABBO APS">
        <div
          ref={carouselRef}
          className="natale-carousel__track"
          onScroll={(event) => {
            const element = event.currentTarget;
            const next = Math.round(element.scrollLeft / element.clientWidth);
            if (next !== activeIndex) setActiveIndex(next);
          }}
        >
          {slides.map((slide, index) => (
            <article key={slide.id} className={`natale-slide natale-slide--${slide.tone}`} aria-labelledby={`${slide.id}-title`}>
              <img className="natale-slide__image" src={slide.image} alt={slide.alt} width="1200" height="1600" loading={index === 0 ? "eager" : "lazy"} />
              <div className="natale-slide__scrim" />
              <div className="natale-slide__content">
                <div className="natale-slide__heading">
                  <h2 id={`${slide.id}-title`}>{slide.title}</h2>
                  {slide.age && <span className="natale-slide__age">{slide.age}</span>}
                </div>
                <p>{slide.description}</p>
                <a className="natale-cta" href={slide.href} target={slide.href.startsWith("http") ? "_blank" : undefined} rel={slide.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                  {slide.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="natale-carousel__controls" aria-label="Scegli attività">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={index === activeIndex ? "natale-carousel__dot natale-carousel__dot--active" : "natale-carousel__dot"}
              onClick={() => goToSlide(index)}
              aria-label={`Vai a ${slide.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
      </section>

      <section id="5x1000" className="natale-support" aria-labelledby="natale-support-title">
        <div className="natale-support__layout">
          <div className="natale-support__intro">
            <HeartHandshake size={32} aria-hidden="true" />
            <h2 id="natale-support-title">A Natale, investiamo nel futuro.</h2>
            <p>Insieme possiamo creare un futuro migliore per le prossime generazioni. Il ricavato verrà investito nei laboratori, nelle attività e nei momenti di aggregazione per ragazze e ragazzi.</p>
          </div>

          <div className="natale-support__cards">
            <a className="natale-support-card natale-support-card--five" href="#5x1000">
              <div className="natale-support-card__topline">
                <span>5×1000</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </div>
              <strong>Scegli ABBO.</strong>
              <p>Codice fiscale ABBO APS</p>
              <span className="natale-support-card__code">94070530152</span>
            </a>
            <a className="natale-support-card natale-support-card--donation" href={organization.paypalUrl} target="_blank" rel="noopener noreferrer">
              <div className="natale-support-card__topline">
                <HeartHandshake size={22} aria-hidden="true" />
                <ArrowUpRight size={22} aria-hidden="true" />
              </div>
              <strong>Sostieni i prossimi momenti.</strong>
              <p>Una donazione per continuare a creare attività e comunità.</p>
              <span className="natale-support-card__action">Dona su PayPal <ArrowUpRight size={17} aria-hidden="true" /></span>
            </a>
          </div>
        </div>

        <div className="natale-socials">
          <span>Restiamo in contatto</span>
          <div className="natale-socials__links">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram ABBO APS"><Instagram size={21} aria-hidden="true" /></a>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn ABBO APS"><Linkedin size={21} aria-hidden="true" /></a>
            <a href={siteConfig.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok ABBO APS"><Music2 size={21} aria-hidden="true" /></a>
            <a href={siteConfig.socials.discord} target="_blank" rel="noopener noreferrer" aria-label="Discord ABBO APS"><MessageCircle size={21} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <footer className="natale-footer">
        <div>
          <img src={`${import.meta.env.BASE_URL}logo_abbo_bianco.svg`} alt="ABBO APS" width="96" height="96" />
          <p>Creiamo i momenti a cui vorresti tornare.</p>
        </div>
        <a href={`mailto:${email}`}><Mail size={18} aria-hidden="true" /> {email}</a>
        <small>© 2026 ABBO APS</small>
      </footer>
    </main>
  );
}
