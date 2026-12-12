import seed from "../server/seed.json";
import { safeUrl } from "./ProjectDetail";

const starterArabic = {
  name: "فؤاد الشامي",
  role: "مطوّر واجهات خلفية",
  headline: "أبني ما يجعل الأنظمة تعمل خلف الكواليس.",
  intro: "طالب هندسة أنظمة الحاسوب · غزة، فلسطين",
  overview:
    "أنا فؤاد، طالب هندسة أنظمة الحاسوب في جامعة الأزهر بغزة. أطور خدمات خلفية ومنتجات ويب، ولدي خبرة عملية في التجارة الرقمية والمنصات المجتمعية وتحليل المتطلبات. أعمل على ربط القرارات البرمجية باحتياجات الناس وسير العمل الذي تخدمه.",
  focus:
    "الخدمات الخلفية · تكامل واجهات البرمجة · نمذجة البيانات · تحليل المتطلبات",
};

export function heroProfile(profile, language) {
  if (language !== "ar") return profile;
  const localized = { ...profile };
  for (const [key, translation] of Object.entries(starterArabic)) {
    localized[key] =
      profile[key + "Ar"] ||
      (profile[key] === seed.profile[key] ? translation : profile[key]);
  }
  return localized;
}

export function PortfolioHero({ profile, language, onResume }) {
  const arabic = language === "ar";
  const localized = heroProfile(profile, language);
  const portrait = safeUrl(profile.portrait) || seed.profile.portrait;
  const fields = (key) => ({
    lang:
      arabic &&
      localized[key] === profile[key] &&
      localized[key] !== profile[key + "Ar"]
        ? "en"
        : undefined,
    dir: "auto",
  });

  return (
    <section
      className="portfolio-hero"
      id="home"
      tabIndex={-1}
      aria-labelledby="portfolio-headline"
    >
      <div className="portfolio-hero-inner">
        <div className="portfolio-hero-copy">
          <p className="portfolio-discipline">
            <span {...fields("role")}>{localized.role}</span>
            <span>{arabic ? "هندسة البرمجيات" : "Software Engineering"}</span>
          </p>
          <p className="portfolio-name" {...fields("name")}>
            {localized.name}
          </p>
          <h1 id="portfolio-headline" {...fields("headline")}>
            {localized.headline}
          </h1>
          <p className="portfolio-intro" {...fields("intro")}>
            {localized.intro}
          </p>
          <p className="portfolio-overview" {...fields("overview")}>
            {localized.overview}
          </p>
          <ul className="portfolio-focus" {...fields("focus")}>
            {(localized.focus ?? "")
              .split("·")
              .map((value) => value.trim())
              .filter(Boolean)
              .map((value, index) => (
                <li key={index}>{value}</li>
              ))}
          </ul>
          <div className="portfolio-actions">
            <a
              className="portfolio-button portfolio-button-primary"
              href="#projects"
            >
              {arabic ? "استكشف المشاريع" : "View projects"}{" "}
              <span aria-hidden="true">↓</span>
            </a>
            <a className="portfolio-button" href={"mailto:" + profile.email}>
              {arabic ? "راسلني" : "Contact"} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="portfolio-social">
            {[
              ["GitHub", profile.github],
              ["LinkedIn", profile.linkedin],
              ["Instagram", profile.instagram],
            ].map(([label, url]) => {
              const href = safeUrl(url);
              return (
                href && (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    lang="en"
                    dir="ltr"
                  >
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                )
              );
            })}
            <button type="button" onClick={onResume}>
              {arabic ? "عرض السيرة الذاتية" : "View CV"}{" "}
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
        <figure className="portfolio-portrait">
          <div
            className="portfolio-portrait-frame"
            data-custom={portrait !== seed.profile.portrait}
          >
            <img
              src={portrait}
              alt={localized.name}
              width="1254"
              height="1254"
              fetchPriority="high"
            />
          </div>
          <figcaption>
            <a href="#inquiry">
              {arabic ? "لنتحدث" : "Let’s talk"}{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
