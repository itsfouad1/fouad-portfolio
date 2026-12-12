import { useEffect, useRef, useState } from "react";

const links = [
  ["home", "Home", "الرئيسية"],
  ["about", "About", "نبذة"],
  ["projects", "Projects", "المشاريع"],
  ["case-studies", "Case studies", "دراسات الحالة"],
  ["education", "Education", "محتوى تعليمي"],
  ["experience", "Experience", "الخبرات"],
  ["skills", "Skills", "المهارات"],
  ["inquiry", "Contact", "تواصل"],
];

export function PortfolioHeader({ preferences, onResume }) {
  const { language, setLanguage, theme, setTheme } = preferences;
  const arabic = language === "ar";
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const line = (header.current?.offsetHeight ?? 0) + 64;
      const current = links.findLast(([id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActive(current?.[0] ?? "home");
      setScrolled(window.scrollY > 8);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 1200px)");
    function onKey(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menu.current?.focus();
    }
    function onPointer(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function onResize(event) {
      if (event.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  function activateSection(id) {
    setOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  }

  const logo =
    "/brand/" +
    (arabic ? "arabic-" : "english-") +
    (theme === "dark" ? "white.svg" : "navy.svg");
  const themeLabel =
    theme === "dark"
      ? arabic
        ? "تفعيل الوضع الفاتح"
        : "Switch to light mode"
      : arabic
        ? "تفعيل الوضع الداكن"
        : "Switch to dark mode";
  return (
    <header ref={header} className="portfolio-header" data-scrolled={scrolled}>
      <div className="portfolio-header-inner">
        <a
          className="portfolio-logo"
          href="#home"
          onClick={() => activateSection("home")}
        >
          <img
            src={logo}
            width="102"
            height="40"
            alt={arabic ? "فؤاد" : "Fouad"}
          />
        </a>
        <div className="portfolio-controls">
          <button
            type="button"
            className="portfolio-control"
            onClick={() => setLanguage(arabic ? "en" : "ar")}
            aria-label={arabic ? "Switch to English" : "التبديل إلى العربية"}
            lang={arabic ? "en" : "ar"}
          >
            {arabic ? "EN" : "عربي"}
          </button>
          <button
            type="button"
            className="portfolio-control"
            title={themeLabel}
            aria-label={themeLabel}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              {theme === "dark" ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2" />
                </>
              ) : (
                <path d="M20.5 15.5A9 9 0 0 1 8.5 3.5a9 9 0 1 0 12 12Z" />
              )}
            </svg>
          </button>
          <button
            ref={menu}
            type="button"
            className="portfolio-control portfolio-menu"
            aria-controls="portfolio-navigation"
            aria-expanded={open}
            aria-label={
              open
                ? arabic
                  ? "إغلاق القائمة"
                  : "Close navigation"
                : arabic
                  ? "فتح القائمة"
                  : "Open navigation"
            }
            onClick={() => setOpen(!open)}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d={open ? "m5 5 14 14M19 5 5 19" : "M3 8h18M3 16h18"} />
            </svg>
          </button>
        </div>
        <nav
          id="portfolio-navigation"
          className="portfolio-navigation"
          data-open={open}
          aria-label={arabic ? "التنقل الرئيسي" : "Primary navigation"}
        >
          {links.map(([id, en, ar]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => activateSection(id)}
            >
              {arabic ? ar : en}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              if (open) menu.current?.focus();
              setOpen(false);
              onResume();
            }}
          >
            {arabic ? "السيرة الذاتية" : "Resume"}
          </button>
        </nav>
      </div>
    </header>
  );
}
