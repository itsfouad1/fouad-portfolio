import { useEffect, useState } from "react";
import { PortfolioHeader } from "./PortfolioHeader";
import { PortfolioHero, heroProfile } from "./PortfolioHero";
import { usePortfolioPreferences } from "./portfolioPreferences";
import { Admin, api } from "./Admin";
import seed from "../server/seed.json";
import { Resume } from "./Resume";
import { Contact } from "./Contact";
import { Skills, Process } from "./Skills";
import { ProjectDetail, safeUrl } from "./ProjectDetail";
import { BuyMeCoffee } from "./BuyMeCoffee";
import {
  About,
  CaseStudies,
  Certificates,
  Education,
  Experience,
  PortfolioStatistics,
  Projects,
  SectionHeading,
} from "./PortfolioSections";
import { localExperience, localProject, pick } from "./portfolioCopy";

export function App() {
  return location.pathname.startsWith("/admin") ? <Admin /> : <Portfolio />;
}

function Portfolio() {
  const preferences = usePortfolioPreferences();
  const { language } = preferences;
  const t = (en, ar) => pick(language, en, ar);
  const [content, setContent] = useState(seed);
  const [status, setStatus] = useState("loading");
  const [active, setActive] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  useEffect(() => {
    let mounted = true;
    const preview = new URLSearchParams(location.search).has("preview");
    api(preview ? "/api/admin" : "/api/content")
      .then((result) => {
        if (!mounted) return;
        setContent(result.draft || result);
        setStatus("ready");
      })
      .catch(() => {
        if (mounted) setStatus(preview ? "preview-error" : "published-error");
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.title =
      language === "ar"
        ? "فؤاد الشامي | مطوّر واجهات خلفية"
        : "Fouad Al-Shami | Backend Developer";
  }, [language]);

  const profile = content.profile;
  const projects = content.projects.map((project) =>
    localProject(project, language),
  );
  const experiences = (content.experiences ?? seed.experiences).map((entry) =>
    localExperience(entry, language),
  );
  const certificates = (content.certificates ?? []).filter((item) =>
    [
      item.title,
      item.titleAr,
      item.issuer,
      item.issuerAr,
      item.date,
      item.dateAr,
      item.url,
    ].some((value) => typeof value === "string" && value.trim()),
  );
  const skills = content.skills.map((skill) => skill.trim()).filter(Boolean);
  const counts = [
    projects.length,
    experiences.length,
    skills.length,
    certificates.length,
  ];
  const openResume = () => setResumeOpen(true);
  const socials = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Instagram", profile.instagram || "https://www.instagram.com/itsfouad1/"],
    ["YouTube", profile.youtube],
    ["TikTok", profile.tiktok],
    ["Threads", profile.threads || "https://www.threads.com/@itsfouad1"],
    ["Facebook", profile.facebook],
    ["X", profile.x],
  ].filter(([, url]) => safeUrl(url));
  const phone = (profile.whatsapp || "").replace(/[^0-9]/g, "");
  const displayPhone = (profile.contactPhone || profile.whatsapp || "").trim();
  const phoneNumber = displayPhone.replace(/[\s().-]/g, "");
  const phoneHref = /^\+?\d{6,15}$/.test(phoneNumber) ? "tel:" + phoneNumber : "";
  const address = language === "ar"
    ? profile.contactAddressAr || profile.contactAddress || "غزة، فلسطين"
    : profile.contactAddress || profile.contactAddressAr || "Gaza, Palestine";
  const directContact = phone
    ? "https://wa.me/" + phone
    : profile.email
      ? "mailto:" + profile.email
      : "#inquiry";
  return (
    <div className="portfolio-shell">
      <a
        className="portfolio-skip"
        href="#home"
        onClick={() =>
          document.getElementById("home")?.focus({ preventScroll: true })
        }
      >
        {t("Skip to content", "انتقل إلى المحتوى")}
      </a>
      <PortfolioHeader preferences={preferences} onResume={openResume} />
      <main>
        {status.endsWith("-error") && (
          <p className="portfolio-alert" role="alert">
            {status === "preview-error"
              ? t(
                  "Draft preview requires signing in to the dashboard. Showing the starter content.",
                  "سجّل الدخول إلى لوحة التحكم لمعاينة المسودة. يظهر هنا المحتوى الأولي.",
                )
              : t(
                  "Live content could not be loaded. Showing the starter content.",
                  "تعذّر تحميل المحتوى المنشور. يظهر هنا المحتوى الأولي.",
                )}
          </p>
        )}
        <PortfolioHero
          profile={profile}
          language={language}
          onResume={openResume}
        />
        <PortfolioStatistics
          counts={counts}
          ready={status !== "loading"}
          language={language}
        />
        <About profile={profile} language={language} />
        <Projects
          projects={projects}
          language={language}
          onProject={setActive}
        />
        <CaseStudies
          projects={projects}
          language={language}
          onProject={setActive}
        />
        <Education items={content.education} language={language} />
        <Experience items={experiences} language={language} />
        <section
          className="editorial-section"
          id="skills"
          tabIndex={-1}
          aria-labelledby="skills-title"
        >
          <div className="editorial-container">
            <SectionHeading
              id="skills-title"
              label={t("Tools & approach", "الأدوات والنهج")}
              title={t("Built with intention.", "أدوات أستخدمها بوعي.")}
            />
            <Skills
              skills={skills}
              projects={content.projects}
              language={language}
              onProject={setActive}
            />
          </div>
        </section>
        <Certificates items={certificates} language={language} />
        <Process language={language} />
        <Contact profile={profile} language={language} />
        {resumeOpen && (
          <Resume
            profile={heroProfile(profile, language)}
            language={language}
            onClose={() => setResumeOpen(false)}
          />
        )}
        {active !== null && projects[active] && (
          <ProjectDetail
            project={projects[active]}
            tone={active % 3}
            language={language}
            onClose={() => setActive(null)}
          />
        )}
      </main>
      <footer className="editorial-footer">
        <div className="editorial-container">
          <div className="editorial-footer-row">
            <address className="editorial-footer-details">
              <span><bdi>{address}</bdi></span>
              {phoneHref && <a href={phoneHref}><bdi>{displayPhone}</bdi></a>}
              {profile.email && <a href={"mailto:" + profile.email}><bdi>{profile.email}</bdi></a>}
            </address>
            <nav
              className="editorial-footer-nav"
              aria-label={t("Footer links", "روابط التذييل")}
            >
              {socials.map(([label, url]) => (
                <a
                  key={label}
                  href={safeUrl(url)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label}
                </a>
              ))}
              <a
                className="editorial-footer-contact"
                href={directContact}
                target={phone ? "_blank" : undefined}
                rel={phone ? "noreferrer" : undefined}
              >
                {phone ? t("WhatsApp", "واتساب") : t("Contact", "تواصل")}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </div>
          <div className="editorial-footer-meta">
              <span>
                © {new Date().getFullYear()}{" "}
                <bdi>{heroProfile(profile, language).name}</bdi>
              </span>
              <a href="#home">
                {t("Back to top", "العودة للأعلى")}{" "}
                <span aria-hidden="true">↑</span>
              </a>
          </div>
        </div>
      </footer>
      <BuyMeCoffee url={profile.supportUrl} language={language} />
    </div>
  );
}
