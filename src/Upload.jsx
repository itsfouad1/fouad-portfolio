import { useState } from "react";
import { api } from "./Admin";
export function Upload({
  label,
  accept = "image/png,image/jpeg,image/webp",
  onUploaded,
}) {
  const [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <label className="upload-field">
      {label}
      <input
        type="file"
        disabled={busy}
        accept={accept}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          if (file.size > 10 * 1024 * 1024) {
            setStatus("الحد الأقصى 10 ميجابايت");
            return;
          }
          setBusy(true);
          setStatus("جارٍ الرفع…");
          try {
            const base64 = await new Promise((resolve, reject) => {
              const r = new FileReader();
              r.onload = () => resolve(r.result.split(",")[1]);
              r.onerror = reject;
              r.readAsDataURL(file);
            });
            const data = await api("/api/upload", "POST", {
              type: file.type,
              base64,
            });
            onUploaded(data.url);
            setStatus("تم الرفع. احفظ المسودة أو انشر التعديل.");
          } catch (err) {
            setStatus(err.message || "تعذر رفع الملف");
          } finally {
            setBusy(false);
            e.target.value = "";
          }
        }}
      />
      <small role="status">
        {status || "PNG / JPG / WebP — حتى 10 ميجابايت"}
      </small>
    </label>
  );
}
