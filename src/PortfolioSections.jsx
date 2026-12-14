import { useEffect, useRef, useState } from "react";
import { instagramReel, youtubeVideo } from "../server/education.mjs";
import { safeUrl } from "./ProjectDetail";
import {
  localAbout,
  localCertificate,
  pick,
  projectFields,
  projectLinks,
} from "./portfolioCopy";

export function SectionHeading({ id, label, title, description }) {
  return (
    <header className="editorial-heading">
      <p className="editorial-label">{label}</p>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}

export function Stack({ value }) {
  const entries = (value || "")
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);
  if (!entries.length) return null;
  return (
    <ul className="editorial-stack">
      {entries.map((item, i) => (
        <li key={i} dir="auto">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, language }) {
  const links = projectLinks(project, language).filter(([, url]) =>
    safeUrl(url),
  );
  if (!links.length) return null;
  return (
    <div className="editorial-links">
      {links.map(([label, url]) => (
        <a key={label} href={safeUrl(url)} target="_blank" rel="noreferrer">
          {label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export function PortfolioStatistics({ counts, ready, language }) {
  const section = useRef(null);
  const played = useRef(false);
  const [progress, setProgress] = useState(1);
  const labels =
    language === "ar"
      ? ["المشاريع", "الخبرات", "المهارات", "الشهادات"]
      : ["Projects", "Experience entries", "Skills", "Credentials"];
  const formatter = new Intl.NumberFormat(language);
  useEffect(() => {
    if (!ready || played.current || !window.IntersectionObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        played.current = true;
        const start = performance.now();
        function tick(now) {
          const elapsed = motion.matches ? 1 : Math.min(1, (now - start) / 720);
          setProgress(1 - (1 - elapsed) ** 3);
          if (elapsed < 1) frame = requestAnimationFrame(tick);
        }
        setProgress(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    observer.observe(section.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ready]);

  return (
    <section
      className="portfolio-stats"
      ref={section}
      aria-label={pick(
        language,
        "Portfolio statistics",
        "إحصائيات البورتفوليو",
      )}
    >
      <dl className="editorial-container">
        {counts.map((count, index) => (
          <div key={index}>
            <dt>{labels[index]}</dt>
            <dd>
              <span className="sr-only">{formatter.format(count)}</span>
              <span aria-hidden="true">
                {formatter.format(Math.round(count * progress))}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Projects({ projects, language, onProject }) {
  return (
    <section
      className="editorial-section"
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <div className="editorial-container">
        <SectionHeading
          id="projects-title"
          label={pick(language, "Portfolio", "البورتفوليو")}
          title={pick(language, "Selected projects", "مشاريع مختارة")}
        />
        <div className="editorial-projects">
          {projects.map((project, index) => {
            const image = safeUrl(project.image);
            return (
              <article
                className="editorial-project"
                key={index}
                data-tone={index % 3}
              >
                <div
                  className="editorial-project-visual project-art"
                  data-image={Boolean(image)}
                  aria-hidden="true"
                >
                  {image ? (
                    <img
                      src={image}
                      alt=""
                      width="640"
                      height="420"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="project-art-mark">
                      {Array.from(project.name.trim())[0]}
                    </span>
                  )}
                  <bdi className="project-art-type">{project.type}</bdi>
                </div>
                <div className="editorial-project-copy">
                  <h3 className="editorial-project-name">
                    <bdi>{project.name}</bdi>
                  </h3>
                  {project.status && (
                    <p className="editorial-project-status">
                      <bdi>{project.status}</bdi>
                    </p>
                  )}
                  <p className="editorial-project-summary">
                    <bdi>{project.detail}</bdi>
                  </p>
                  <Stack value={project.stack} />
                </div>
                <button
                  type="button"
                  className="editorial-project-open"
                  onClick={() => onProject(index)}
                  aria-label={
                    pick(language, "Explore ", "استكشف ") + project.name
                  }
                >
                  {pick(language, "View case study", "عرض دراسة الحالة")}{" "}
                  <span aria-hidden="true">↗</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CaseStudies({ projects, language, onProject }) {
  return (
    <section
      className="editorial-section editorial-tint"
      id="case-studies"
      tabIndex={-1}
      aria-labelledby="cases-title"
    >
      <div className="editorial-container">
        <SectionHeading
          id="cases-title"
          label={pick(language, "Case studies", "دراسات الحالة")}
          title={pick(
            language,
            "Real needs. Considered solutions.",
            "احتياجات فعلية وحلول مدروسة.",
          )}
          description={pick(
            language,
            "The problem, the approach and my contribution to each project.",
            "المشكلة والنهج ومساهمتي في كل مشروع.",
          )}
        />
        <div className="editorial-cases">
          {projects.map((project, index) => (
            <details key={index} className="editorial-case">
              <summary>
                <span>
                  <strong>
                    <bdi>{project.name}</bdi>
                  </strong>
                  <small>
                    <bdi>{project.type}</bdi>
                  </small>
                </span>
                <span className="editorial-case-status" dir="auto">
                  {project.status}
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <div className="editorial-case-body">
                {safeUrl(project.image) && (
                  <img
                    className="editorial-case-image"
                    src={safeUrl(project.image)}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <p dir="auto">{project.detail}</p>
                <div className="editorial-case-fields">
                  {projectFields(project, language).map(([label, value]) => (
                    <section key={label}>
                      <h4>{label}</h4>
                      <p dir="auto">{value}</p>
                    </section>
                  ))}
                </div>
                {project.flow && (
                  <div className="editorial-flow">
                    <strong>
                      {pick(
                        language,
                        "How the parts connect",
                        "كيف تتصل الأجزاء",
                      )}
                    </strong>
                    <p dir="auto">{project.flow}</p>
                  </div>
                )}
                <Stack value={project.stack} />
                <ProjectLinks project={project} language={language} />
                <button
                  className="portfolio-button"
                  type="button"
                  onClick={() => onProject(index)}
                >
                  {pick(language, "Explore full case", "استكشف دراسة الحالة")}{" "}
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ profile, language }) {
  return (
    <section
      className="editorial-section editorial-tint"
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <div className="editorial-container editorial-about">
        <SectionHeading
          id="about-title"
          label={pick(language, "About me", "نبذة عني")}
          title={pick(
            language,
            "Thoughtful systems. Useful outcomes.",
            "أنظمة مدروسة ونتائج مفيدة.",
          )}
        />
        <div>
          <p dir="auto">{localAbout(profile, language)}</p>
          <a className="editorial-text-link" href="#inquiry" id="contact">
            {pick(language, "Let’s build something useful", "لنبنِ شيئًا مفيدًا")}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Experience({ items, language }) {
  return (
    <section
      className="editorial-section"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
    >
      <div className="editorial-container">
        <SectionHeading
          id="experience-title"
          label={pick(language, "Experience", "الخبرات")}
          title={pick(
            language,
            "Work, teams & responsibilities.",
            "أعمال وفرق ومسؤوليات.",
          )}
          description={pick(
            language,
            "Building practical products, understanding user needs and collaborating with others.",
            "بناء منتجات عملية وفهم احتياجات المستخدمين والتعاون مع الفرق.",
          )}
        />
        <div className="editorial-timeline">
          {items.map((entry, index) => (
            <article key={index}>
              <div>
                <span className="editorial-label" dir="auto">
                  {entry.period}
                </span>
                <p dir="auto">{entry.location}</p>
              </div>
              <div>
                <h3 dir="auto">{entry.role}</h3>
                <p className="editorial-org" dir="auto">
                  {entry.organization}
                </p>
                <p dir="auto">{entry.description}</p>
                {entry.responsibilities && (
                  <ul>
                    {entry.responsibilities
                      .split("\n")
                      .filter(Boolean)
                      .map((line, i) => (
                        <li key={i} dir="auto">
                          {line}
                        </li>
                      ))}
                  </ul>
                )}
                <Stack value={entry.stack} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certificates({ items, language }) {
  if (!items.length) return null;
  return (
    <section className="editorial-section" aria-labelledby="certificates-title">
      <div className="editorial-container">
        <SectionHeading
          id="certificates-title"
          label={pick(language, "Learning & credentials", "التعلّم والشهادات")}
          title={pick(
            language,
            "Always building my skills.",
            "أواصل تطوير مهاراتي.",
          )}
        />
        <div className="editorial-credentials">
          {items.map((raw, index) => {
            const item = localCertificate(raw, language);
            return (
              <article key={index}>
                {safeUrl(item.image) && (
                  <img className="certificate-image" src={safeUrl(item.image)} alt={item.title} loading="lazy" />
                )}
                <small dir="auto">{item.date}</small>
                <h3 dir="auto">{item.title}</h3>
                <p dir="auto">{item.issuer}</p>
                {safeUrl(item.url) && (
                  <a
                    className="editorial-text-link"
                    href={safeUrl(item.url)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {pick(language, "View credential", "عرض الشهادة")} ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Education({ items, language }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const episodes = (Array.isArray(items) ? items : []).flatMap((item) => {
    const instagram = instagramReel(item?.instagram);
    const youtube = youtubeVideo(item?.youtube);
    const url = instagram || youtube;
    const en = typeof item?.title === "string" ? item.title.trim() : "";
    const ar = typeof item?.titleAr === "string" ? item.titleAr.trim() : "";
    const title = language === "ar" ? ar || en : en || ar;
    return url && title ? [{ ...item, url, title, instagram, youtube }] : [];
  });
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    function updateEdges() {
      const offset = Math.abs(track.scrollLeft);
      setEdges({
        previous: offset > 2,
        next: track.scrollWidth - track.clientWidth - offset > 2,
      });
    }
    updateEdges();
    track.addEventListener("scroll", updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", updateEdges);
      observer.disconnect();
    };
  }, [episodes.length, language]);

  function moveReels(step) {
    const track = trackRef.current;
    const card = track.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const stride = card.getBoundingClientRect().width + gap;
    track.scrollBy({
      left: stride * step * (language === "ar" ? -1 : 1),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <section
      className="editorial-section editorial-tint"
      id="education"
      tabIndex={-1}
      aria-labelledby="education-title"
    >
      <div className="editorial-container">
        <SectionHeading
          id="education-title"
          label={pick(language, "Educational content", "محتوى تعليمي")}
          title={pick(language, "Think it through", "فكّر فيها")}
          description={pick(
            language,
            "A series about programming, data structures and algorithms.",
            "سلسلة عن البرمجة وهياكل البيانات والخوارزميات.",
          )}
        />
        {episodes.length ? (
          <div className="editorial-reel-gallery">
            <div
              ref={trackRef}
              className="editorial-reels"
              role="region"
              aria-labelledby="education-title"
              tabIndex={edges.previous || edges.next ? 0 : undefined}
            >
              {episodes.map((episode, index) => (
                <article key={episode.url + index}>
                  <a href={episode.url} target="_blank" rel="noreferrer" className="editorial-reel">
                    <span className="editorial-reel-cover">
                      {safeUrl(episode.cover) && (
                        <img
                          src={safeUrl(episode.cover)}
                          alt=""
                          width="360"
                          height="640"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <span aria-hidden="true">▶</span>
                    </span>
                    <strong dir="auto">{episode.title}</strong>
                  </a>
                  <div className="editorial-reel-links">
                    {episode.instagram && (
                      <a href={episode.instagram} target="_blank" rel="noreferrer">
                        {pick(language, "Watch on Instagram", "شاهد على Instagram")} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {episode.youtube && (
                      <a href={episode.youtube} target="_blank" rel="noreferrer">
                        {pick(language, "Watch on YouTube", "شاهد على YouTube")} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {[-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                className="editorial-reel-arrow"
                data-side={step < 0 ? "previous" : "next"}
                disabled={step < 0 ? !edges.previous : !edges.next}
                onClick={() => moveReels(step)}
                aria-label={step < 0
                  ? pick(language, "Previous episode", "الحلقة السابقة")
                  : pick(language, "Next episode", "الحلقة التالية")}
              >
                <span aria-hidden="true">{step * (language === "ar" ? -1 : 1) < 0 ? "←" : "→"}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="editorial-empty">
            {pick(
              language,
              "Episodes will appear here when they’re published.",
              "ستظهر الحلقات هنا عند نشرها.",
            )}
          </p>
        )}
      </div>
    </section>
  );
}
