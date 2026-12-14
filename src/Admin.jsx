import { useState, useEffect } from "react";
import { Upload } from "./Upload";
import { safeUrl } from "./ProjectDetail";
import { ArabicFields, EducationEditor } from "./EducationEditor";

const profileArabic = [
  ["name", "الاسم"],
  ["role", "المسمّى"],
  ["headline", "العنوان الرئيسي"],
  ["intro", "التعريف المختصر"],
  ["overview", "التعريف المهني"],
  ["focus", "محاور التخصص — افصل بعلامة ·"],
  ["about", "نبذة عني"],
];
const projectArabic = [
  ["name", "اسم المشروع"],
  ["type", "التصنيف"],
  ["detail", "الوصف"],
  ["stack", "التقنيات"],
  ["status", "الحالة"],
  ["role", "دوري"],
  ["challenge", "المشكلة"],
  ["solution", "الحل"],
  ["decisions", "القرارات التقنية"],
  ["result", "النتيجة"],
  ["flow", "تدفق العمل"],
];
const experienceArabic = [
  ["organization", "الجهة أو الفريق"],
  ["role", "الدور"],
  ["period", "الفترة"],
  ["description", "الملخص"],
  ["location", "المكان"],
  ["responsibilities", "المسؤوليات — نقطة في كل سطر"],
  ["stack", "التقنيات أو مجالات العمل"],
];
const certificateArabic = [
  ["title", "اسم الشهادة"],
  ["issuer", "الجهة المانحة"],
  ["date", "التاريخ"],
];
function readCertificate(item, index) {
  const text = (...values) => values.find((value) => typeof value === "string" && value.trim())?.trim() || "";
  const title = text(item?.title, item?.en?.name, item?.name);
  const titleAr = text(item?.titleAr, item?.ar?.title, item?.ar?.name);
  if (!title && !titleAr) throw Error(`اسم الشهادة مفقود في السطر رقم ${index + 1}.`);
  return {
    title,
    issuer: text(item.issuer, item.en?.issuer),
    date: text(item.date),
    url: [item.url, item.en?.pdfUrl, item.ar?.pdfUrl, item.verificationUrl].map(safeUrl).find(Boolean) || "",
    image: safeUrl(text(item.image, item.imageUrl)),
    titleAr,
    issuerAr: text(item.issuerAr, item.ar?.issuer),
    dateAr: text(item.dateAr, item.ar?.date),
  };
}

function certificateKey(item) {
  return [item.title || item.titleAr, item.issuer || item.issuerAr, item.date]
    .map((value) => String(value ?? "").trim().toLowerCase()).join("\n");
}

export async function api(url, method = "GET", body) {
  const r = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await r.json();
  if (!r.ok) throw Error(data.error || "تعذر الاتصال");
  return data;
}
export function Admin() {
  const [data, setData] = useState(null),
    [password, setPassword] = useState(""),
    [tab, setTab] = useState("overview"),
    [note, setNote] = useState(""),
    [busy, setBusy] = useState(false);
  async function load() {
    try {
      setData(await api("/api/admin"));
    } catch {}
  }
  useEffect(() => {
    load();
  }, []);
  async function action(fn, message) {
    setBusy(true);
    setNote("");
    try {
      await fn();
      setNote(message);
    } catch (e) {
      setNote(e.message);
    } finally {
      setBusy(false);
    }
  }
  if (!data)
    return (
      <main className="admin login" dir="rtl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            action(async () => {
              await api("/api/login", "POST", { password });
              setPassword("");
              await load();
            }, "تم الدخول");
          }}
        >
          <p className="eyebrow">FOUAD / STUDIO</p>
          <h1>مرحبًا فؤاد</h1>
          <p>مساحتك لإدارة البورتفوليو.</p>
          <label>
            كلمة المرور
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button disabled={busy} className="button primary">
            دخول لوحة التحكم
          </button>
          <p role="status">{note}</p>
          <a href="/">العودة للموقع</a>
        </form>
      </main>
    );
  const d = data.draft;
  const update = (key, value) =>
    setData((previous) => ({
      ...previous,
      draft: {
        ...previous.draft,
        [key]: typeof value === "function" ? value(previous.draft[key]) : value,
      },
    }));
  async function importCertificates(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    input.value = "";
    await action(async () => {
      let items;
      try {
        items = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
      } catch {
        throw Error("تعذر قراءة الملف. اختَر ملف JSON صالحًا.");
      }
      if (!Array.isArray(items) || !items.length) throw Error("الملف لازم يحتوي على قائمة شهادات.");
      const imported = items.map(readCertificate);
      update("certificates", (current = []) => {
        const seen = new Set(current.map(certificateKey));
        const additions = imported.filter((item) => {
          const key = certificateKey(item);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        return [...current, ...additions];
      });
    }, "تمت قراءة الشهادات وإضافة السجلات الجديدة. احفظ المسودة أو انشر التعديلات.");
  }

  const updateEntry = (section, index, field, value) =>
    update(section, (entries) =>
      entries.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry,
      ),
    );
  const profile = (key, value) =>
    setData((prev) => ({
      ...prev,
      draft: {
        ...prev.draft,
        profile: { ...prev.draft.profile, [key]: value },
      },
    }));
  return (
    <main className="admin" dir="rtl">
      <aside>
        <a href="/" className="monogram">
          FA
        </a>
        <p>مساحة الإدارة</p>
        {[
          ["overview", "نظرة عامة"],
          ["profile", "الهوية والنبذة"],
          ["projects", "المشاريع"],
          ["skills", "المهارات"],
          ["experiences", "الخبرات"],
          ["certificates", "الشهادات"],
          ["education", "فكّر فيها"],
          ["messages", "الرسائل"],
        ].map(([k, label]) => (
          <button
            className={tab === k ? "active" : ""}
            onClick={() => setTab(k)}
            key={k}
          >
            {label}
            {k === "messages" &&
              ` (${data.messages.filter((m) => !m.is_read).length})`}
          </button>
        ))}
        <a href="/?preview=1" target="_blank" rel="noreferrer">
          معاينة المسودة المحفوظة ↗
        </a>
        <a href="/api/export" download>
          تنزيل نسخة من المحتوى والرسائل
        </a>
        <button
          onClick={() =>
            action(async () => {
              await api("/api/logout", "POST");
              setData(null);
            }, "تم الخروج")
          }
        >
          تسجيل الخروج
        </button>
      </aside>
      <section className="admin-main">
        <header>
          <div>
            <p className="eyebrow">YOUR PORTFOLIO, YOUR CONTROL</p>
            <h1>لوحة التحكم</h1>
          </div>
          <div className="admin-actions">
            <button
              disabled={busy}
              onClick={() =>
                action(() => api("/api/draft", "PUT", d), "تم حفظ المسودة")
              }
              className="button"
            >
              حفظ المسودة
            </button>
            <button
              disabled={busy}
              onClick={() =>
                action(async () => {
                  await api("/api/draft", "PUT", d);
                  await api("/api/publish", "POST");
                }, "تم نشر التعديلات")
              }
              className="button primary"
            >
              نشر التعديلات
            </button>
          </div>
        </header>
        <p className="admin-note" role="status">
          {note || "احفظ المسودة قبل فتح المعاينة. النشر يحدّث الموقع للزوار."}
        </p>
        {tab === "overview" && (
          <div>
            <div className="overview-grid">
              {[
                ["المشاريع", d.projects.length],
                ["المهارات", d.skills.filter(Boolean).length],
                ["الخبرات", (d.experiences || []).length],
                [
                  "الرسائل الجديدة",
                  data.messages.filter((m) => !m.is_read).length,
                ],
              ].map(([label, count]) => (
                <article className="admin-panel" key={label}>
                  <strong>{count}</strong>
                  <p>{label}</p>
                </article>
              ))}
            </div>
            <article className="admin-panel">
              <h2>حدّث موقعك بثلاث خطوات</h2>
              <ol>
                <li>عدّل المحتوى من الأقسام الجانبية.</li>
                <li>احفظ المسودة وافتح معاينتها.</li>
                <li>انشر التعديلات عندما تصبح جاهزة.</li>
              </ol>
              <p>
                تنزيل نسخة المحتوى يشمل النصوص والرسائل. لنسخة كاملة احتفظ أيضًا
                بمجلد data الذي يحتوي قاعدة البيانات والملفات المرفوعة.
              </p>
            </article>
          </div>
        )}
        {tab === "profile" && (
          <div className="admin-panel">
            <h2>الهوية والنبذة</h2>
            <div className="media-editor">
              <img
                className="portrait-preview"
                src={d.profile.portrait}
                alt="الصورة الحالية"
              />
              <Upload
                label="رفع صورة شخصية"
                onUploaded={(url) => profile("portrait", url)}
              />
            </div>
            <Upload
              label="رفع السيرة الذاتية PDF"
              accept="application/pdf"
              onUploaded={(url) => profile("cv", url)}
            />
            {d.profile.cv && (
              <a href={d.profile.cv} target="_blank" rel="noreferrer">
                عرض ملف السيرة الحالي ↗
              </a>
            )}
            {[
              ["name", "الاسم"],
              ["role", "المسمّى"],
              ["headline", "العنوان الرئيسي"],
              ["intro", "التعريف المختصر"],
              ["overview", "التعريف المهني في الواجهة"],
              ["focus", "محاور التخصص — افصل بينها بعلامة ·"],
              ["about", "نبذة عني"],
              ["portrait", "رابط الصورة"],
              ["email", "البريد"],
              ["github", "رابط GitHub"],
              ["linkedin", "رابط LinkedIn"],
              ["instagram", "رابط Instagram"],
              ["youtube", "رابط قناة YouTube"],
              ["tiktok", "رابط TikTok"],
              ["threads", "رابط Threads"],
              ["facebook", "رابط Facebook"],
              ["x", "رابط X"],
              ["contactPhone", "رقم الهاتف العام بمفتاح الدولة"],
              ["contactAddress", "العنوان العام بالإنجليزية"],
              ["contactAddressAr", "العنوان العام بالعربية"],
              ["cv", "رابط السيرة الذاتية"],
              ["whatsapp", "رقم واتساب بمفتاح الدولة — اختياري"],
              ["calendar", "رابط حجز موعد — اختياري"],
              ["supportUrl", "رابط الدعم HTTPS — اختياري"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                {["about", "overview"].includes(key) ? (
                  <textarea
                    value={d.profile[key] || ""}
                    onChange={(e) => profile(key, e.target.value)}
                  />
                ) : (
                  <input
                    dir={key === "contactAddressAr" ? "rtl" : "ltr"}
                    value={d.profile[key] || ""}
                    onChange={(e) => profile(key, e.target.value)}
                  />
                )}
              </label>
            ))}
            <ArabicFields
              record={d.profile}
              fields={profileArabic}
              onChange={profile}
            />
          </div>
        )}
        {tab === "projects" && (
          <div>
            <button
              className="button"
              onClick={() =>
                update("projects", [
                  ...d.projects,
                  {
                    name: "New project",
                    type: "",
                    detail: "",
                    stack: "",
                    status: "In progress",
                  },
                ])
              }
            >
              إضافة مشروع
            </button>
            {d.projects.map((p, i) => (
              <article className="admin-panel" key={i}>
                <div className="project-editor-title">
                  <h2>{p.name}</h2>
                  <div>
                    <button
                      disabled={i === 0}
                      onClick={() => {
                        const a = [...d.projects];
                        [a[i - 1], a[i]] = [a[i], a[i - 1]];
                        update("projects", a);
                      }}
                    >
                      تحريك للأعلى
                    </button>
                    <button
                      onClick={() =>
                        update(
                          "projects",
                          d.projects.filter((_, j) => j !== i),
                        )
                      }
                    >
                      حذف من المسودة
                    </button>
                  </div>
                </div>
                {[
                  ["name", "اسم المشروع"],
                  ["type", "التصنيف"],
                  ["detail", "الوصف"],
                  ["stack", "التقنيات"],
                  ["status", "الحالة"],
                  ["role", "دوري في المشروع"],
                  ["challenge", "المشكلة"],
                  ["solution", "الحل"],
                  ["decisions", "القرارات التقنية"],
                  ["result", "النتيجة أو المرحلة الحالية"],
                  ["flow", "تدفق العمل أو البيانات"],
                  ["liveUrl", "رابط التجربة"],
                  ["sourceUrl", "رابط الكود"],
                  ["videoUrl", "رابط تسجيل الشاشة"],
                  ["image", "رابط صورة المشروع"],
                  ["gallery", "صور إضافية — رابط في كل سطر"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <textarea
                      rows={
                        [
                          "detail",
                          "challenge",
                          "solution",
                          "decisions",
                          "result",
                          "gallery",
                        ].includes(key)
                          ? 3
                          : 1
                      }
                      value={p[key] || ""}
                      onChange={(e) =>
                        update(
                          "projects",
                          d.projects.map((x, j) =>
                            j === i ? { ...x, [key]: e.target.value } : x,
                          ),
                        )
                      }
                    />
                  </label>
                ))}
                <ArabicFields
                  record={p}
                  fields={projectArabic}
                  onChange={(key, value) =>
                    updateEntry("projects", i, key, value)
                  }
                />
                <Upload
                  label="رفع صورة للمشروع"
                  onUploaded={(url) =>
                    update(
                      "projects",
                      d.projects.map((x, j) =>
                        j === i ? { ...x, image: url } : x,
                      ),
                    )
                  }
                />
                {p.image && (
                  <img
                    className="project-upload-preview"
                    src={p.image}
                    alt={p.name}
                  />
                )}
              </article>
            ))}
          </div>
        )}
        {tab === "experiences" && (
          <div>
            <button
              className="button"
              onClick={() =>
                update("experiences", [
                  ...(d.experiences || []),
                  { organization: "", role: "", period: "", description: "" },
                ])
              }
            >
              إضافة خبرة
            </button>
            {(d.experiences || []).map((exp, i) => (
              <article className="admin-panel" key={i}>
                <h2>{exp.organization || "خبرة جديدة"}</h2>
                {[
                  ["organization", "الجهة أو الفريق"],
                  ["role", "الدور"],
                  ["period", "الفترة"],
                  ["description", "ملخص الخبرة"],
                  ["location", "المكان أو نمط العمل"],
                  ["responsibilities", "المسؤوليات — نقطة في كل سطر"],
                  ["stack", "التقنيات أو مجالات العمل — افصل بعلامة ·"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <textarea
                      rows={
                        ["description", "responsibilities"].includes(key)
                          ? 5
                          : 1
                      }
                      value={exp[key] || ""}
                      onChange={(e) =>
                        update(
                          "experiences",
                          d.experiences.map((x, j) =>
                            j === i ? { ...x, [key]: e.target.value } : x,
                          ),
                        )
                      }
                    />
                  </label>
                ))}
                <ArabicFields
                  record={exp}
                  fields={experienceArabic}
                  onChange={(key, value) =>
                    updateEntry("experiences", i, key, value)
                  }
                />
                <button
                  className="button"
                  disabled={!i}
                  onClick={() => {
                    const a = [...d.experiences];
                    [a[i - 1], a[i]] = [a[i], a[i - 1]];
                    update("experiences", a);
                  }}
                >
                  تحريك للأعلى
                </button>
                <button
                  className="button"
                  onClick={() =>
                    update(
                      "experiences",
                      d.experiences.filter((_, j) => j !== i),
                    )
                  }
                >
                  حذف من المسودة
                </button>
              </article>
            ))}
          </div>
        )}
        {tab === "certificates" && (
          <div>
            <label className="upload-field">
              استيراد الشهادات من ملف JSON
              <input type="file" accept=".json,application/json" disabled={busy} onChange={importCertificates} />
            </label>
            <button
              className="button"
              onClick={() =>
                update("certificates", [
                  ...(d.certificates || []),
                  { title: "", issuer: "", date: "", url: "" },
                ])
              }
            >
              إضافة شهادة
            </button>
            {(d.certificates || []).map((c, i) => (
              <article className="admin-panel" key={i}>
                <h2>{c.title || "شهادة جديدة"}</h2>
                {[
                  ["title", "اسم الشهادة"],
                  ["issuer", "الجهة المانحة"],
                  ["date", "التاريخ"],
                  ["url", "رابط الملف أو التحقق"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <input
                      value={c[key] || ""}
                      onChange={(e) =>
                        update(
                          "certificates",
                          d.certificates.map((x, j) =>
                            j === i ? { ...x, [key]: e.target.value } : x,
                          ),
                        )
                      }
                    />
                  </label>
                ))}
                <ArabicFields
                  record={c}
                  fields={certificateArabic}
                  onChange={(key, value) =>
                    updateEntry("certificates", i, key, value)
                  }
                />
                {safeUrl(c.image) && (
                  <img className="certificate-image" src={safeUrl(c.image)} alt="معاينة الشهادة" />
                )}
                <Upload
                  label="رفع صورة الشهادة"
                  onUploaded={(image) => update("certificates", (items) =>
                    items.map((item, index) => index === i ? { ...item, image } : item),
                  )}
                />
                {c.image && (
                  <button
                    className="button"
                    onClick={() => update("certificates", (items) =>
                      items.map((item, index) => index === i ? { ...item, image: "" } : item),
                    )}
                  >
                    إزالة صورة الشهادة
                  </button>
                )}
                <Upload
                  label="رفع الشهادة PDF"
                  accept="application/pdf"
                  onUploaded={(url) =>
                    update(
                      "certificates",
                      d.certificates.map((x, j) =>
                        j === i ? { ...x, url } : x,
                      ),
                    )
                  }
                />
                <button
                  className="button"
                  onClick={() =>
                    update(
                      "certificates",
                      d.certificates.filter((_, j) => j !== i),
                    )
                  }
                >
                  حذف من المسودة
                </button>
              </article>
            ))}
          </div>
        )}
        {tab === "education" && (
          <EducationEditor
            episodes={d.education || []}
            onChange={(change) => update("education", change)}
          />
        )}
        {tab === "skills" && (
          <div className="admin-panel">
            <h2>المهارات</h2>
            <label>
              مهارة في كل سطر
              <textarea
                rows="12"
                value={d.skills.join("\n")}
                onChange={(e) => update("skills", e.target.value.split("\n"))}
              />
            </label>
          </div>
        )}
        {tab === "messages" && (
          <div>
            {data.messages.length === 0 ? (
              <div className="admin-panel">
                <h2>صندوقك جاهز</h2>
                <p>رسائل نموذج التواصل ستظهر هنا.</p>
              </div>
            ) : (
              data.messages.map((m) => (
                <article className="admin-panel" key={m.id}>
                  <p className="eyebrow">{m.subject || "General inquiry"}</p>
                  <h2>
                    {m.name} {!m.is_read && <small>جديد</small>}
                  </h2>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                  <p className="message-body">{m.message}</p>
                  <small>{new Date(m.created).toLocaleString("ar")}</small>
                  {!m.is_read && (
                    <button
                      className="button"
                      onClick={() =>
                        action(async () => {
                          await api("/api/read", "POST", { id: m.id });
                          await load();
                        }, "تم تحديد الرسالة كمقروءة")
                      }
                    >
                      تحديد كمقروءة
                    </button>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  );
}
