import { useState } from "react";
import { api } from "./Admin";
import { safeUrl } from "./ProjectDetail";
import { pick } from "./portfolioCopy";

const subjects = [
  ["Project collaboration", "التعاون على مشروع"],
  ["Backend development", "تطوير واجهة خلفية"],
  ["Job opportunity", "فرصة عمل"],
  ["Something else", "موضوع آخر"],
];

const statusCopy = {
  sent: [
    "Your message is in my inbox. Thank you for reaching out.",
    "وصلت رسالتك إلى صندوق الوارد. شكرًا لتواصلك.",
  ],
  failed: [
    "Your message couldn’t be sent. Please try again later.",
    "تعذّر إرسال رسالتك. جرّب مرة أخرى لاحقًا.",
  ],
  clipboard: [
    "You can select and copy the email address directly.",
    "يمكنك تحديد عنوان البريد ونسخه مباشرةً.",
  ],
};

export function Contact({ profile, language }) {
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const t = (en, ar) => pick(language, en, ar);
  const phone = (profile.whatsapp || "").replace(/[^0-9]/g, "");
  const social = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Instagram", profile.instagram],
    [t("CV / Resume", "السيرة الذاتية"), profile.cv],
  ].filter(([, url]) => safeUrl(url));

  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setNote("");
    try {
      await api("/api/contact", "POST", Object.fromEntries(new FormData(form)));
      setNote("sent");
      form.reset();
    } catch {
      setNote("failed");
    } finally {
      setSending(false);
    }
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setNote("clipboard");
    }
  }

  return (
    <section
      className="editorial-section editorial-contact"
      id="inquiry"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <div className="editorial-container">
        <header className="editorial-heading">
          <p className="editorial-label">{t("Contact", "تواصل")}</p>
          <h2 id="contact-title">
            {t(
              "A good project starts with a conversation.",
              "كل مشروع جيد يبدأ بحوار.",
            )}
          </h2>
          <p>
            {t(
              "Have a product to build, a backend challenge or an opportunity to share?",
              "عندك منتج بدك تبنيه، أو تحدٍ تقني، أو فرصة حابب تشاركها؟",
            )}
          </p>
        </header>
        <div className="editorial-contact-grid">
          <form className="editorial-form" onSubmit={send}>
            <h3>{t("Send a message", "أرسل رسالة")}</h3>
            <div className="editorial-form-pair">
              <label>
                {t("Your name", "اسمك")}{" "}
                <input
                  name="name"
                  dir="auto"
                  required
                  maxLength={120}
                  autoComplete="name"
                />
              </label>
              <label>
                {t("Email address", "البريد الإلكتروني")}{" "}
                <input
                  name="email"
                  dir="ltr"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                />
              </label>
            </div>
            <label>
              {t("What would you like to discuss?", "عن ماذا تحب أن نتحدث؟")}
              <select name="subject" defaultValue={subjects[0][0]}>
                {subjects.map(([en, ar]) => (
                  <option key={en} value={en}>
                    {t(en, ar)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Your message", "رسالتك")}{" "}
              <textarea
                dir="auto"
                name="message"
                required
                minLength={5}
                maxLength={5000}
                rows={5}
              />
            </label>
            <div className="editorial-submit">
              <button
                type="submit"
                className="portfolio-button portfolio-button-primary"
                disabled={sending}
              >
                {sending
                  ? t("Sending…", "جارٍ الإرسال…")
                  : t("Send message", "أرسل الرسالة")}{" "}
                <span aria-hidden="true">↗</span>
              </button>
              <small>
                {t(
                  "Delivered to my private dashboard.",
                  "تصل الرسالة إلى لوحة التحكم الخاصة بي.",
                )}
              </small>
            </div>
            <p role="status">{note && t(...statusCopy[note])}</p>
          </form>
          <aside className="editorial-contact-options">
            <h3>
              {t(
                "Let’s find the right next step.",
                "خلّينا نحدد الخطوة الجاية.",
              )}
            </h3>
            <p>
              {t(
                "I’m interested in practical web products, backend work and thoughtful collaboration. Start with a short message about your idea.",
                "أهتم بمنتجات الويب العملية والعمل على الواجهات الخلفية والتعاون. ابدأ برسالة قصيرة عن فكرتك.",
              )}
            </p>
            {profile.email && (
              <div className="editorial-contact-channel">
                <strong>{t("Email me directly", "راسلني مباشرةً")}</strong>
                <a href={"mailto:" + profile.email}>
                  <bdi>{profile.email}</bdi>
                </a>
                <button
                  type="button"
                  aria-label={t("Copy email address", "انسخ البريد الإلكتروني")}
                  onClick={copyAddress}
                >
                  {copied ? t("Copied", "نُسخ") : t("Copy", "نسخ")}
                </button>
              </div>
            )}
            <div className="editorial-links">
              {safeUrl(profile.calendar) && (
                <a
                  href={safeUrl(profile.calendar)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Find a time to talk", "احجز وقتًا للحديث")} ↗
                </a>
              )}
              {phone && (
                <a
                  href={"https://wa.me/" + phone}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("WhatsApp", "واتساب")} ↗
                </a>
              )}
              {social.map(([label, url]) => (
                <a
                  key={label}
                  href={safeUrl(url)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label} ↗
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
