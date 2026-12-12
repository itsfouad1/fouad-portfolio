import { useRef, useState } from "react";
import { episodeFile, newEpisodes, readEpisodeFile } from "./episodeFile.mjs";
import { Upload } from "./Upload";

const fields = [
  ["title", "عنوان الحلقة بالإنجليزية"],
  ["titleAr", "عنوان الحلقة بالعربية"],
  ["instagram", "رابط الحلقة المنشورة على Instagram"],
  ["youtube", "رابط الحلقة على YouTube"],
  ["cover", "رابط صورة الغلاف"],
];

export function EducationEditor({ episodes, onChange }) {
  const fileInput = useRef(null);
  const [importStatus, setImportStatus] = useState("");
  const [importing, setImporting] = useState(false);

  async function importEpisodes(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setImportStatus("");
    setImporting(true);
    try {
      const rows = readEpisodeFile(await file.text());
      const unique = newEpisodes(episodes, rows);
      const entries = unique.map((episode) => ({ ...episode, id: crypto.randomUUID() }));
      if (entries.length) {
        onChange((current) => [...(current ?? []), ...newEpisodes(current ?? [], entries)]);
      }
      const added = entries.length ? "تمت إضافة " + entries.length + " إلى المسودة." : "ما في حلقات جديدة بالملف.";
      const skipped = rows.length - entries.length;
      setImportStatus(added + (skipped ? " تم تجاوز " + skipped + " مكررة." : ""));
    } catch (error) {
      setImportStatus(error.message);
    } finally {
      input.value = "";
      setImporting(false);
    }
  }

  function downloadEpisodes() {
    const url = URL.createObjectURL(new Blob([episodeFile(episodes)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "fakker-fiha-episodes.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function update(index, field, value) {
    const id = episodes[index].id;
    onChange((current) =>
      (current ?? []).map((episode, i) =>
        (id ? episode.id === id : i === index)
          ? { ...episode, [field]: value }
          : episode,
      ),
    );
  }

  function moveUp(index) {
    const reordered = [...episodes];
    [reordered[index - 1], reordered[index]] = [
      reordered[index],
      reordered[index - 1],
    ];
    onChange(reordered);
  }

  return (
    <div>
      <article className="admin-panel">
        <h2>فكّر فيها</h2>
        <p>
          تظهر الحلقة للزوار بعد النشر عند وجود عنوان ورابط صالح على Instagram أو YouTube. الغلاف اختياري، ويفضّل رفعه بنسبة 9:16.
        </p>
        <button
          type="button"
          className="button"
          onClick={() =>
            onChange((current) => [
              ...(current ?? []),
              {
                id: globalThis.crypto.randomUUID(),
                title: "",
                titleAr: "",
                instagram: "",
                youtube: "",
                cover: "",
              },
            ])
          }
        >
          إضافة حلقة
        </button>
        <div className="education-file-actions">
          <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={importEpisodes}/>
          <button type="button" className="button" disabled={importing} onClick={() => fileInput.current?.click()}>
            {importing ? "جارٍ الاستيراد…" : "استيراد الحلقات من JSON"}
          </button>
          <button type="button" className="button" disabled={!episodes.length} onClick={downloadEpisodes}>
            تنزيل بيانات الحلقات
          </button>
        </div>
        <p role="status">{importStatus}</p>
      </article>
      {episodes.map((episode, index) => (
        <article className="admin-panel" key={episode.id ?? index}>
          <h2>{episode.titleAr || episode.title || "حلقة جديدة"}</h2>
          {fields.map(([field, label]) => (
            <label key={field}>
              {label}
              <input
                dir={field === "titleAr" ? "rtl" : "ltr"}
                value={episode[field] ?? ""}
                onChange={(event) => update(index, field, event.target.value)}
              />
            </label>
          ))}
          <Upload
            label="رفع غلاف الحلقة"
            onUploaded={(url) => update(index, "cover", url)}
          />
          <button
            type="button"
            className="button"
            disabled={!index}
            onClick={() => moveUp(index)}
          >
            تحريك للأعلى
          </button>
          <button
            type="button"
            className="button"
            onClick={() => onChange(episodes.filter((_, i) => i !== index))}
          >
            حذف من المسودة
          </button>
        </article>
      ))}
    </div>
  );
}

export function ArabicFields({ record, fields, onChange }) {
  return (
    <details className="translation-editor">
      <summary>النسخة العربية</summary>
      {fields.map(([field, label]) => (
        <label key={field}>
          {label}
          <textarea
            dir="rtl"
            rows={3}
            value={record[field + "Ar"] ?? ""}
            onChange={(event) => onChange(field + "Ar", event.target.value)}
          />
        </label>
      ))}
    </details>
  );
}
