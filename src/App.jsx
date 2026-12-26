import { useEffect, useState } from "react";
import "./App.css";

const profile = {
  name: "Ashok Kumar",
  role: "Web & React Developer",
  location: "Coimbatore, Tamil Nadu, India",
  email: "ashokkumarmanjeeswaran@gmail.com",
  whatsappDisplay: "+91 63800 15975",
  whatsappNumber: "916380015975",
  availability: "Open for freelance & project work",
  skills: [
    "React",
    "JavaScript (ES6+)",
    "HTML5 & CSS3",
    "Responsive Design",
    "Vite",
    "UI Architecture",
    "Performance & SEO",
    "REST APIs",
  ],
};

const projects = [
  {
    title: "Nilan Infra",
    domain: "nilaninfra.com",
    category: "Business",
    role: "Business Website",
    year: "Coimbatore",
    text: "Website for a Coimbatore-based construction firm covering residential villas, commercial buildings, and infrastructure.",
    tags: ["Responsive UI", "Lead Gen", "Business"],
    live: "https://nilaninfra.com",
    embed: true,
  },
  {
    title: "Shanmugam Associates",
    domain: "associatesshanmugam.in",
    category: "Business",
    role: "Service & Lead Gen",
    year: "Est. 1977",
    text: "Website for painting and waterproofing contractors in Coimbatore, structured around service discovery and enquiries.",
    tags: ["Services", "Mobile First", "Enquiries"],
    live: "https://associatesshanmugam.in",
    embed: true,
  },
  {
    title: "Hindusthan Hospitals",
    domain: "hindusthanhospital.com",
    category: "React",
    role: "React Web App",
    year: "Healthcare",
    text: "Hospital web application built with React for patients to explore departments, doctors, and care services.",
    tags: ["React", "Healthcare", "SPA"],
    live: "https://hindusthanhospital.com",
    embed: true,
  },
  {
    title: "Kaali Global",
    domain: "kaaliglobal.com",
    category: "Export",
    role: "Export Showcase",
    year: "Global Trade",
    text: "Product and export website for a South Indian spice supplier specializing in Idukki green cardamom and black pepper.",
    tags: ["Export", "Product Showcase", "SEO"],
    live: "https://kaaliglobal.com",
    embed: true,
  },
  {
    title: "Gain Wisdom",
    domain: "gainwisdom.in",
    category: "React",
    role: "Web Platform",
    year: "Digital",
    text: "Web platform and digital presence built for Gain Wisdom.",
    tags: ["Web Platform", "UI Design"],
    live: "https://gainwisdom.in",
    embed: false,
  },
];

const categories = ["All", "Business", "React", "Export"];

const capabilities = [
  {
    num: "01",
    title: "Company & service websites",
    detail: "Clear, fast-loading sites built for local businesses, contractors, exporters, and clinics.",
  },
  {
    num: "02",
    title: "React applications",
    detail: "Custom frontends and interactive interfaces structured for maintainability and speed.",
  },
  {
    num: "03",
    title: "Redesigns & upkeep",
    detail: "Updating older sites for mobile screens, fixing layout issues, and handling ongoing changes.",
  },
];

const projectTypes = ["Business Website", "React App", "Redesign", "Maintenance"];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewMode, setPreviewMode] = useState("desktop");
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Business Website",
    subject: "",
    message: "",
  });
  const [topBanner, setTopBanner] = useState("");

  useEffect(() => {
    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);
      setShowTop(window.scrollY > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  function copyEmail() {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !message) return;

    const lines = [
      `Hello ${profile.name},`,
      "",
      `*Project Type:* ${form.projectType}`,
      `*Name:* ${name}`,
      email ? `*Email:* ${email}` : null,
      subject ? `*Subject:* ${subject}` : null,
      `*Requirement:*`,
      message,
    ].filter((line) => line !== null);

    const waUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");

    setForm({
      name: "",
      email: "",
      projectType: "Business Website",
      subject: "",
      message: "",
    });
    setTopBanner(`Message sent to WhatsApp (${profile.whatsappDisplay})!`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="site">
      <header className="topbar">
        <div
          className="scroll-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
        {topBanner && (
          <div className="top-banner" role="status" aria-live="polite">
            <div className="wrap top-banner-inner">
              <span>✓ {topBanner}</span>
              <button
                type="button"
                className="top-banner-close"
                onClick={() => setTopBanner("")}
                aria-label="Dismiss notification"
              >
                ×
              </button>
            </div>
          </div>
        )}
        <div className="wrap topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>{profile.name}</span>
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav className={menuOpen ? "open" : ""}>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
              Hire me
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-band">
          <div className="hero wrap">
            <div className="hero-main">
              <div className="status-badge">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>
              <h1>
                Hi, I’m {profile.name} — I build <em>modern websites</em> &amp; React apps.
              </h1>
              <p className="intro">
                Based in {profile.location}. From construction firms and healthcare portals to
                export showcases, I design and build fast, responsive sites tailored for real businesses.
              </p>
              <div className="hero-links">
                <a className="btn-solid" href="#work">Explore selected work</a>
                <a className="btn-outline" href="#contact">Start a project</a>
              </div>
            </div>

            <aside className="hero-panel" aria-label="Developer details">
              <div className="panel-header">
                <div className="avatar-monogram" aria-hidden="true">AK</div>
                <div>
                  <strong>{profile.name}</strong>
                  <span>{profile.role}</span>
                </div>
              </div>
              <div className="panel-row">
                <span className="panel-label">Location</span>
                <span className="panel-value">{profile.location}</span>
              </div>
              <div className="panel-row">
                <span className="panel-label">Shipped</span>
                <span className="panel-value">{projects.length} Live Client Sites</span>
              </div>
              <div className="panel-row">
                <span className="panel-label">WhatsApp</span>
                <a
                  className="panel-link"
                  href={`https://wa.me/${profile.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.whatsappDisplay}
                </a>
              </div>
              <div className="panel-row">
                <span className="panel-label">Email</span>
                <div className="panel-email-group">
                  <a className="panel-link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="work" className="wrap section">
          <div className="section-head">
            <div>
              <p className="section-kicker">Portfolio</p>
              <h2>Selected work</h2>
            </div>

            <div className="work-controls">
              <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`filter-tab${activeCategory === cat ? " active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="viewport-toggle" role="group" aria-label="Preview viewport size">
                <button
                  type="button"
                  className={previewMode === "desktop" ? "active" : ""}
                  onClick={() => setPreviewMode("desktop")}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className={previewMode === "mobile" ? "active" : ""}
                  onClick={() => setPreviewMode("mobile")}
                >
                  Mobile
                </button>
              </div>
            </div>
          </div>

          <div className="work-grid">
            {visibleProjects.map((p, idx) => (
              <article
                className={`work-item${idx === 0 && activeCategory === "All" ? " featured" : ""}`}
                key={p.domain}
              >
                <a
                  className={`frame ${previewMode}`}
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${p.title} (${p.domain})`}
                >
                  <div className="frame-bar">
                    <span className="frame-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span className="frame-domain">{p.domain}</span>
                    <span className="frame-ext" aria-hidden="true">↗</span>
                  </div>
                  <div className="frame-screen">
                    {p.embed ? (
                      <iframe
                        src={p.live}
                        title={`${p.title} preview`}
                        loading="lazy"
                        tabIndex={-1}
                      />
                    ) : (
                      <div className="frame-placeholder">
                        <strong>{p.title}</strong>
                        <span>{p.domain}</span>
                      </div>
                    )}
                  </div>
                </a>

                <div className="work-meta">
                  <div className="work-title-row">
                    <h3>{p.title}</h3>
                    <span className="work-role">{p.role}</span>
                  </div>
                  <p>{p.text}</p>
                  <ul className="tag-list">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="work-footer">
                    <span className="work-tag">{p.year}</span>
                    <a className="work-link" href={p.live} target="_blank" rel="noreferrer">
                      Visit {p.domain} ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap section about-grid">
          <div className="about-lead">
            <p className="section-kicker">About Me</p>
            <h2>Built to last, easy to use.</h2>
            <p className="about-copy">
              I’m {profile.name}, a web developer based in {profile.location}. I work directly with
              business owners and teams to build straightforward, responsive websites—sites that load
              quickly, communicate clearly, and turn visitors into enquiries.
            </p>

            <div className="skills-block">
              <span className="skills-label">Core stack &amp; focus</span>
              <ul className="skills-list">
                {profile.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="cap-list">
            {capabilities.map((c) => (
              <li key={c.num} className="cap-card">
                <span className="cap-num">{c.num}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="wrap section">
          <div className="contact-box">
            <div className="contact-copy">
              <p className="section-kicker">Contact</p>
              <h2>Start a conversation</h2>
              <p>
                Have a website or React project in mind? Share your requirement below and send it
                directly to my WhatsApp at{" "}
                <a
                  href={`https://wa.me/${profile.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  {profile.whatsappDisplay}
                </a>.
              </p>

              <div className="contact-details">
                <div>
                  <span>WhatsApp</span>
                  <a
                    href={`https://wa.me/${profile.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-link"
                  >
                    {profile.whatsappDisplay}
                  </a>
                </div>
                <div>
                  <span>Direct email</span>
                  <div className="panel-email-group">
                    <a href={`mailto:${profile.email}`} className="inline-link">
                      {profile.email}
                    </a>
                    <button type="button" className="copy-btn" onClick={copyEmail}>
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="field-group">
                <span className="field-label">What are you looking for?</span>
                <div className="type-chips" role="radiogroup" aria-label="Project type">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`type-chip${form.projectType === type ? " active" : ""}`}
                      onClick={() => setForm((prev) => ({ ...prev, projectType: type }))}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>
              </div>
              <label>
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="Brief summary of your project"
                  value={form.subject}
                  onChange={handleChange}
                />
              </label>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Share a few details about your business, timeline, or goals..."
                  value={form.message}
                  onChange={handleChange}
                />
              </label>
              <div className="form-actions">
                <button type="submit" className="btn-solid">
                  Send message
                </button>
                <a className="btn-outline" href={`mailto:${profile.email}`}>
                  Email instead
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>

      {showTop && (
        <a href="#top" className="back-to-top" aria-label="Back to top">
          ↑
        </a>
      )}
    </div>
  );
}
