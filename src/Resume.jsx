import { useEffect, useRef } from "react";
import { safeUrl } from "./ProjectDetail";

const labels = {
  en: {
    title: "Curriculum vitae",
    close: "Close",
    preview: "PDF preview",
    empty: "My CV is being updated.",
    details:
      "You can explore my experience on this website or get in touch for a copy.",
    request: "Request CV",
    summary: "Experience, skills & selected work.",
    fallback:
      "If the preview is not supported by your browser, open the PDF directly.",
    open: "Open PDF",
    download: "Download CV",
  },
  ar: {
    title: "السيرة الذاتية",
    close: "إغلاق",
    preview: "معاينة PDF",
    empty: "أعمل على تحديث سيرتي الذاتية.",
    details: "يمكنك الاطلاع على خبراتي هنا أو مراسلتي للحصول على نسخة.",
    request: "اطلب السيرة الذاتية",
    summary: "الخبرات والمهارات وأعمال مختارة.",
    fallback: "إذا كان متصفحك لا يدعم المعاينة، افتح ملف PDF مباشرةً.",
    open: "افتح PDF",
    download: "نزّل السيرة الذاتية",
  },
};

export function Resume({ profile, language = "en", onClose }) {
  const ref = useRef(null);
  const url = safeUrl(profile.cv);
  const copy = labels[language];
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = before;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="resume-dialog"
      aria-labelledby="resume-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <header className="resume-header">
        <div className="resume-person">
          <img src={safeUrl(profile.portrait)} alt="" width="74" height="84" />
          <div>
            <p className="eyebrow">{copy.title}</p>
            <h2 id="resume-title" dir="auto">
              {profile.name}
            </h2>
            <p className="resume-role" dir="auto">
              {profile.role}
            </p>
          </div>
        </div>
        <button className="resume-close" onClick={onClose} autoFocus>
          {copy.close}
        </button>
      </header>
      <div className="resume-viewer">
        {url ? (
          <iframe src={url} title={copy.preview} />
        ) : (
          <div className="resume-empty">
            <p className="eyebrow">{copy.preview}</p>
            <h3>{copy.empty}</h3>
            <p>{copy.details}</p>
            <a className="button" href={"mailto:" + profile.email}>
              {copy.request} ↗
            </a>
          </div>
        )}
      </div>
      <footer className="resume-footer">
        <div>
          <strong>{copy.summary}</strong>
          <small>
            {copy.preview} / <bdi>{profile.name}</bdi>
          </small>
          {url && <p>{copy.fallback}</p>}
        </div>
        {url && (
          <div className="resume-actions">
            <a href={url} target="_blank" rel="noreferrer">
              {copy.open} ↗
            </a>
            <a
              className="button primary"
              download="Fouad-Al-Shami-CV.pdf"
              href={url}
            >
              {copy.download} ↓
            </a>
          </div>
        )}
      </footer>
    </dialog>
  );
}
