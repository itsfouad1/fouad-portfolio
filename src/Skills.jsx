import { useState } from "react";
import { pick, skillLabel } from "./portfolioCopy";

const categories = [
  ["All", "الكل"],
  ["Backend", "الواجهات الخلفية"],
  ["Data", "البيانات"],
  ["Cloud", "السحابة"],
  ["Product", "المنتج"],
];
const category = (value) =>
  /cloudflare|r2|storage/i.test(value)
    ? "Cloud"
    : /sql|database|supabase|d1/i.test(value)
      ? "Data"
      : /requirements|analysis/i.test(value)
        ? "Product"
        : "Backend";

export function Skills({ skills, projects, language, onProject }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const list = skills.filter(
    (value) => filter === "All" || category(value) === filter,
  );
  const matches = selected
    ? projects
        .map((project, index) => ({ project, index }))
        .filter(({ project }) =>
          (project.stack || "")
            .toLowerCase()
            .includes(selected.split(" / ")[0].toLowerCase()),
        )
    : [];
  return (
    <>
      <div
        className="editorial-filter"
        aria-label={pick(language, "Filter skills", "صفِّ المهارات")}
      >
        {categories.map(([en, ar]) => (
          <button
            key={en}
            type="button"
            aria-pressed={filter === en}
            onClick={() => {
              setFilter(en);
              setSelected(null);
            }}
          >
            {pick(language, en, ar)}
          </button>
        ))}
      </div>
      <div className="editorial-skill-list">
        {list.length ? (
          list.map((skill, index) => (
            <button
              type="button"
              key={index}
              dir="auto"
              aria-pressed={selected === skill}
              onClick={() => setSelected(selected === skill ? null : skill)}
            >
              {skillLabel(skill, language)}
            </button>
          ))
        ) : (
          <p>
            {pick(
              language,
              "No skills in this category yet.",
              "لا توجد مهارات مضافة في هذه الفئة بعد.",
            )}
          </p>
        )}
      </div>
      {selected && (
        <div
          className="editorial-skill-insight"
          role="region"
          aria-label={skillLabel(selected, language)}
        >
          <h3 dir="auto">{skillLabel(selected, language)}</h3>
          {matches.length ? (
            <>
              <p>
                {pick(
                  language,
                  "Explore where this tool appears in my work.",
                  "اطّلع على المشاريع التي استخدمت فيها هذه الأداة.",
                )}
              </p>
              <div className="editorial-links">
                {matches.map(({ project, index }) => (
                  <button
                    type="button"
                    className="portfolio-button"
                    key={index}
                    onClick={() => onProject(index)}
                  >
                    {project.nameAr && language === "ar"
                      ? project.nameAr
                      : project.name}{" "}
                    ↗
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p>
              {pick(
                language,
                "This skill is part of my toolkit. A related case study has not been linked yet.",
                "هذه المهارة ضمن أدواتي، ولم تُربط بها دراسة حالة بعد.",
              )}
            </p>
          )}
        </div>
      )}
    </>
  );
}

const steps = {
  en: [
    [
      "Understand",
      "Start with the real need.",
      "Identify who will use the product, the problem they face, and the constraints that shape the solution.",
    ],
    [
      "Structure",
      "Give the idea a clear foundation.",
      "Define requirements, data relationships, responsibilities and the boundaries between system components.",
    ],
    [
      "Build",
      "Turn the plan into working software.",
      "Implement the backend and integrations in small, reviewable steps, with clear behavior for normal and failed requests.",
    ],
    [
      "Refine",
      "Improve through use and feedback.",
      "Review the experience, handle edge cases and keep the system understandable as the product evolves.",
    ],
  ],
  ar: [
    [
      "أفهم",
      "أبدأ من الحاجة الفعلية.",
      "أحدّد من سيستخدم المنتج والمشكلة التي يواجهها والقيود التي تؤثر في الحل.",
    ],
    [
      "أنظّم",
      "أضع أساسًا واضحًا للفكرة.",
      "أحدّد المتطلبات وعلاقات البيانات والمسؤوليات وحدود مكوّنات النظام.",
    ],
    [
      "أبني",
      "أحوّل الخطة إلى برنامج يعمل.",
      "أنفّذ الواجهة الخلفية والتكاملات بخطوات صغيرة قابلة للمراجعة، مع سلوك واضح للطلبات العادية والمتعثّرة.",
    ],
    [
      "أحسّن",
      "أطوّر المنتج بناءً على الاستخدام والملاحظات.",
      "أراجع التجربة وأعالج الحالات الاستثنائية وأحافظ على وضوح النظام مع تطوّر المنتج.",
    ],
  ],
};

export function Process({ language }) {
  const [active, setActive] = useState(0);
  const items = steps[language];

  function navigate(event) {
    const forward = language === "ar" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "ar" ? "ArrowRight" : "ArrowLeft";
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if ([forward, backward].includes(event.key))
      next =
        (active + (event.key === forward ? 1 : -1) + items.length) %
        items.length;
    else return;
    event.preventDefault();
    setActive(next);
    document.getElementById("process-tab-" + next)?.focus();
  }

  return (
    <section
      className="editorial-section editorial-tint"
      aria-labelledby="process-title"
    >
      <div className="editorial-container">
        <header className="editorial-heading">
          <p className="editorial-label">
            {pick(language, "How I work", "كيف أعمل")}
          </p>
          <h2 id="process-title">
            {pick(
              language,
              "From a real need to a working system.",
              "من حاجة فعلية إلى نظام يعمل.",
            )}
          </h2>
        </header>
        <div
          className="editorial-process-tabs"
          role="tablist"
          aria-label={pick(language, "My process", "خطوات عملي")}
        >
          {items.map(([title], index) => (
            <button
              type="button"
              key={index}
              role="tab"
              id={"process-tab-" + index}
              aria-selected={active === index}
              aria-controls={"process-content-" + index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={navigate}
            >
              {title}
            </button>
          ))}
        </div>
        {items.map(([, title, body], index) => (
          <article
            className="editorial-process-panel"
            key={index}
            role="tabpanel"
            id={"process-content-" + index}
            aria-labelledby={"process-tab-" + index}
            hidden={active !== index}
          >
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
