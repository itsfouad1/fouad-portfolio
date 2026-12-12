import { useEffect, useRef } from "react";
import { pick, projectFields, projectLinks } from "./portfolioCopy";

export function safeUrl(value) {
  if (typeof value !== "string") return "";
  if (/^\/(?![\/\\])[^\\]*$/.test(value)) return value;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

export function ProjectDetail({ project, tone = 0, language = "en", onClose }) {
  const ref = useRef(null);
  const t = (en, ar) => pick(language, en, ar);
  const cover = safeUrl(project.image);
  const gallery = (project.gallery || "")
    .split("\n")
    .map(safeUrl)
    .filter(Boolean);
  const links = projectLinks(project, language).flatMap(([label, url]) =>
    safeUrl(url) ? [[label, safeUrl(url)]] : [],
  );
  const chapters = projectFields(project, language);
  if (project.flow)
    chapters.push([
      t("How the parts connect", "كيف تتصل الأجزاء"),
      project.flow,
    ]);
  const stack = (project.stack || "")
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);
  const number = new Intl.NumberFormat(language, { minimumIntegerDigits: 2 });

  useEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function goToChapter(index) {
    const chapter = ref.current.querySelector('[data-chapter="' + index + '"]');
    chapter?.focus({ preventScroll: true });
    chapter?.scrollIntoView({ block: "start" });
  }

  return (
    <dialog
      ref={ref}
      className="project-story"
      data-tone={tone}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="project-story-sheet">
        <header className="project-story-bar">
          <span>{t("Case study", "دراسة حالة")}</span>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="project-story-close"
          >
            {t("Close", "إغلاق")} <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="project-story-hero project-art">
          <div>
            <p className="project-story-type">
              <bdi>{project.type}</bdi>
            </p>
            <h2 id="project-title">
              <bdi>{project.name}</bdi>
            </h2>
            {project.status && (
              <p className="project-story-status">
                <bdi>{project.status}</bdi>
              </p>
            )}
          </div>
          {!cover && (
            <span aria-hidden="true" className="project-art-mark">
              {Array.from(project.name.trim())[0]}
            </span>
          )}
        </div>
        <div className="project-story-body">
          <div className="project-story-intro">
            {project.detail && (
              <p>
                <bdi>{project.detail}</bdi>
              </p>
            )}
            {links.length > 0 && (
              <div className="editorial-links">
                {links.map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noreferrer">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          {cover && (
            <img
              className="project-story-cover"
              src={cover}
              alt={project.name}
            />
          )}
          {(chapters.length > 0 || stack.length > 0) && (
            <div className="project-story-layout">
              <aside className="project-story-map">
                {chapters.length > 0 && (
                  <nav
                    aria-label={t("Case study chapters", "أقسام دراسة الحالة")}
                  >
                    <h3>{t("In this case study", "في دراسة الحالة")}</h3>
                    <ol>
                      {chapters.map(([label], index) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => goToChapter(index)}
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                {stack.length > 0 && (
                  <div>
                    <h3>{t("Technologies", "التقنيات")}</h3>
                    <ul className="editorial-stack">
                      {stack.map((item, index) => (
                        <li key={index}>
                          <bdi>{item}</bdi>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
              <div className="project-story-chapters">
                {chapters.map(([label, value], index) => (
                  <section
                    key={label}
                    data-chapter={index}
                    tabIndex={-1}
                    aria-labelledby={"project-chapter-" + index}
                  >
                    <span aria-hidden="true" className="project-story-number">
                      {number.format(index + 1)}
                    </span>
                    <div>
                      <h3 id={"project-chapter-" + index}>{label}</h3>
                      <p>
                        <bdi>{value}</bdi>
                      </p>
                    </div>
                  </section>
                ))}
              </div>
            </div>
          )}
          {gallery.length > 0 && (
            <section
              className="project-story-gallery"
              aria-labelledby="project-gallery-title"
            >
              <h3 id="project-gallery-title">
                {t("Project gallery", "صور المشروع")}
              </h3>
              <div className="editorial-gallery">
                {gallery.map((url, index) => (
                  <a href={url} target="_blank" rel="noreferrer" key={index}>
                    <img
                      loading="lazy"
                      decoding="async"
                      src={url}
                      alt={
                        t("Additional project image", "صورة إضافية للمشروع") +
                        " " +
                        (index + 1)
                      }
                    />
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </dialog>
  );
}
