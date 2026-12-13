import { useEffect, useState, type FormEvent } from "react";

type IconName =
  | "home"
  | "user"
  | "settings"
  | "mail"
  | "code"
  | "brush"
  | "headphones"
  | "rocket"
  | "shield"
  | "pin"
  | "phone"
  | "tag"
  | "message"
  | "arrow";

const navigation: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Accueil", icon: "home" },
  { id: "about", label: "À propos", icon: "user" },
  { id: "services", label: "Services", icon: "settings" },
  { id: "contact", label: "Contact", icon: "mail" },
];

const services: {
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    icon: "code",
    title: "Développement web",
    description: "Des sites modernes, rapides et pensés pour vos objectifs.",
  },
  {
    icon: "brush",
    title: "Design créatif",
    description: "Une identité visuelle élégante, à l’image de votre projet.",
  },
  {
    icon: "headphones",
    title: "Support 24/7",
    description: "Une équipe à vos côtés pour vous accompagner à tout moment.",
  },
];

const iconPaths: Record<IconName, string> = {
  home: "M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5z M9 21v-9h6v9",
  user: "M20 21a8 8 0 0 0-16 0 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  settings:
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.9.4l-.1.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.6-1l-.2.1-2.9-1.7.1-.2a1.7 1.7 0 0 0-.4-1.9l-.1-.1v-3.4l.2-.1a1.7 1.7 0 0 0 1-1.6l-.1-.2 1.7-2.9.2.1a1.7 1.7 0 0 0 1.9-.4l.1-.1h3.4l.1.2a1.7 1.7 0 0 0 1.6 1l.2-.1 2.9 1.7-.1.2a1.7 1.7 0 0 0 .4 1.9l.1.1v3.4z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  code: "m8 17-5-5 5-5 M16 7l5 5-5 5 M14 4l-4 16",
  brush:
    "m14.5 6.5 3 3 M4 20c2.5 0 4-1 4-3 0-1.2-.8-2-2-2-1.5 0-2 1.3-2 2.5 0 1.5-1 2.5-2 2.5 M13 4l7 7-8.5 8.5a2.1 2.1 0 0 1-3 0l-4-4a2.1 2.1 0 0 1 0-3z",
  headphones:
    "M3 14v-3a9 9 0 0 1 18 0v3 M3 14h4v7H5a2 2 0 0 1-2-2z M21 14h-4v7h2a2 2 0 0 0 2-2z M17 21a5 5 0 0 1-5 2",
  rocket:
    "M4 16c-1.5 1.3-2 4-2 4s2.7-.5 4-2l3-3-3-3z M14 10l-4-4a16 16 0 0 1 12-4c0 4-1.5 8.5-4 11l-5 5-5-5z M14 10h.01 M7 17l-3 3",
  shield:
    "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.2a2 2 0 0 1-.6 1.7L7.7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l3.2.5a2 2 0 0 1 2.1 2.4z",
  tag: "M20.6 13.4 13 21l-10-10V3h8z M7 7h.01",
  message: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z",
  arrow: "M5 12h14 M12 5l7 7-7 7",
};

function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      fill="none"
      viewBox="0 0 42 42"
    >
      <ellipse cx="21" cy="21" rx="18" ry="7" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="21"
        cy="21"
        rx="18"
        ry="7"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(60 21 21)"
      />
      <ellipse
        cx="21"
        cy="21"
        rx="18"
        ry="7"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(120 21 21)"
      />
      <circle cx="21" cy="21" r="2" fill="currentColor" />
    </svg>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
      <span className="heading-rule" />
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(formData.get("subject")));
    const body = encodeURIComponent(
      `Bonjour MonSite,\n\n${String(formData.get("message"))}\n\n${String(formData.get("name"))}\n${String(formData.get("email"))}`,
    );
    window.location.href = `mailto:contact@monsite.fr?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <header className="site-header">
        <a
          aria-label="MonSite, accueil"
          className="brand"
          href="#home"
          onClick={() => setActiveSection("home")}
        >
          <BrandMark />
          <span>MonSite</span>
        </a>
        <nav aria-label="Navigation principale" className="main-nav">
          {navigation.map((item) => (
            <a
              aria-current={activeSection === item.id ? "page" : undefined}
              className={activeSection === item.id ? "nav-link active" : "nav-link"}
              href={`#${item.id}`}
              key={item.id}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section
          aria-labelledby="home-title"
          className="hero section-shell"
          id="home"
        >
          <div className="hero-copy">
            <span className="eyebrow">Créons quelque chose de remarquable</span>
            <h1 id="home-title">
              Vos idées,
              <br />
              notre <span>expertise.</span>
            </h1>
            <p>
              Des solutions web simples et efficaces pour donner vie à vos
              projets. De la première idée jusqu’au lancement, nous sommes à
              vos côtés.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#services"
                onClick={() => setActiveSection("services")}
              >
                Découvrir nos services
                <Icon name="arrow" />
              </a>
              <a
                className="text-link"
                href="#about"
                onClick={() => setActiveSection("about")}
              >
                Qui sommes-nous ?
              </a>
            </div>
            <div className="hero-proof">
              <span className="proof-dot" />
              <span>À l’écoute de vos ambitions, à chaque étape.</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              alt="Espace de travail lumineux avec un ordinateur portable et une plante"
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85"
            />
            <div className="image-caption">
              <span className="caption-icon">
                <Icon name="rocket" />
              </span>
              <span>
                <strong>Un projet en tête ?</strong>
                <small>Faisons-le avancer ensemble.</small>
              </span>
            </div>
            <div className="visual-accent" />
          </div>
        </section>

        <section aria-label="Nos engagements" className="value-strip">
          <div className="value-item">
            <span className="value-icon">
              <Icon name="rocket" />
            </span>
            <div>
              <h3>Innovation</h3>
              <p>Des solutions modernes et évolutives.</p>
            </div>
          </div>
          <div className="value-item">
            <span className="value-icon">
              <Icon name="shield" />
            </span>
            <div>
              <h3>Fiabilité</h3>
              <p>Un service de qualité sur lequel compter.</p>
            </div>
          </div>
          <div className="value-item">
            <span className="value-icon">
              <Icon name="headphones" />
            </span>
            <div>
              <h3>À vos côtés</h3>
              <p>Une équipe disponible pour vous aider.</p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="about-title"
          className="about-section section-shell"
          id="about"
        >
          <div className="about-visual">
            <img
              alt="Équipe créative échangeant autour d’un projet"
              loading="lazy"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
            />
            <div className="about-note">
              <strong>Chaque idée mérite</strong>
              <span>de prendre vie.</span>
            </div>
          </div>
          <div className="about-copy">
            <SectionHeading
              id="about-title"
              eyebrow="À propos de nous"
              title="Le numérique, en toute simplicité."
              description="MonSite est une équipe passionnée qui transforme les idées en expériences digitales claires, utiles et durables."
            />
            <p className="about-detail">
              Nous croyons qu’un bon projet commence par une vraie écoute.
              Ensemble, nous imaginons la bonne solution, soignons chaque détail
              et vous accompagnons bien après sa mise en ligne.
            </p>
            <a
              className="button button-outline"
              href="#contact"
              onClick={() => setActiveSection("contact")}
            >
              Parlons de votre projet
              <Icon name="arrow" />
            </a>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="services-section"
          id="services"
        >
          <div className="section-shell">
            <SectionHeading
              id="services-title"
              eyebrow="Ce que nous faisons"
              title="Nos services"
              description="Des compétences complémentaires pour faire avancer vos projets, du concept au quotidien."
            />
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <span className="service-number">0{index + 1}</span>
                  <span className="service-icon">
                    <Icon name={service.icon} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a
                    className="service-link"
                    href="#contact"
                    onClick={() => setActiveSection("contact")}
                  >
                    En savoir plus
                    <Icon name="arrow" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="contact-section section-shell"
          id="contact"
        >
          <SectionHeading
            id="contact-title"
            eyebrow="Nous sommes tout ouïe"
            title="Contactez-nous"
            description="Une question, une idée ou un projet ? Nous serions ravis de vous répondre."
          />
          <div className="contact-layout">
            <aside aria-label="Nos coordonnées" className="contact-card">
              <div className="contact-envelope">
                <Icon name="mail" />
              </div>
              <div className="contact-detail">
                <Icon name="pin" />
                <p>
                  <strong>Notre adresse</strong>
                  <span>123 Rue Exemple, Paris</span>
                </p>
              </div>
              <div className="contact-detail">
                <Icon name="phone" />
                <p>
                  <strong>Téléphone</strong>
                  <a href="tel:+33123456789">+33 1 23 45 67 89</a>
                </p>
              </div>
              <div className="contact-detail">
                <Icon name="mail" />
                <p>
                  <strong>Email</strong>
                  <a href="mailto:contact@monsite.fr">contact@monsite.fr</a>
                </p>
              </div>
              <div className="social-block">
                <strong>Suivez-nous</strong>
                <div className="social-links">
                  <a aria-label="Facebook" href="https://facebook.com">
                    f
                  </a>
                  <a aria-label="Twitter" href="https://twitter.com">
                    𝕏
                  </a>
                  <a aria-label="Instagram" href="https://instagram.com">
                    ◎
                  </a>
                  <a aria-label="LinkedIn" href="https://linkedin.com">
                    in
                  </a>
                </div>
              </div>
            </aside>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <h3>Envoyez-nous un message</h3>
              <div className="form-row">
                <label className="input-wrap">
                  <Icon name="user" />
                  <input
                    aria-label="Votre nom"
                    autoComplete="name"
                    name="name"
                    placeholder="Votre nom"
                    required
                  />
                </label>
                <label className="input-wrap">
                  <Icon name="mail" />
                  <input
                    aria-label="Votre email"
                    autoComplete="email"
                    name="email"
                    placeholder="Votre email"
                    required
                    type="email"
                  />
                </label>
              </div>
              <label className="input-wrap">
                <Icon name="tag" />
                <input
                  aria-label="Objet"
                  name="subject"
                  placeholder="Objet"
                  required
                />
              </label>
              <label className="input-wrap textarea-wrap">
                <Icon name="message" />
                <textarea
                  aria-label="Votre message"
                  name="message"
                  placeholder="Votre message..."
                  required
                  rows={5}
                />
              </label>
              <button className="button button-primary" type="submit">
                <Icon name="arrow" />
                Envoyer le message
              </button>
              <p className="form-note">
                Votre application de messagerie s’ouvrira pour envoyer le
                message.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a
          aria-label="MonSite, retour à l’accueil"
          className="footer-brand"
          href="#home"
          onClick={() => setActiveSection("home")}
        >
          <BrandMark />
          <span>MonSite</span>
        </a>
        <p>© 2025 MonSite. Tous droits réservés.</p>
        <a
          className="footer-top"
          href="#home"
          onClick={() => setActiveSection("home")}
        >
          Haut de page <span>↑</span>
        </a>
      </footer>
    </>
  );
}

export default App;
