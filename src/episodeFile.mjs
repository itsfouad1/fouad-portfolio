import { instagramReel, validEducation, youtubeVideo } from "../server/education.mjs";

export const episodeKeys = ["title", "titleAr", "instagram", "youtube", "cover"];

function episodeFields(item) {
  return Object.fromEntries(episodeKeys.map((key) => [
    key, typeof item[key] === "string" ? item[key].trim() : "",
  ]));
}

export function readEpisodeFile(text) {
  let value;
  try {
    value = JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch {
    throw new Error("تعذّر قراءة الملف. تأكد أنه بصيغة JSON سليمة.");
  }
  const rows = Array.isArray(value) ? value : value?.education;
  if (!Array.isArray(rows) || !rows.length) {
    throw new Error("الملف لازم يحتوي على حلقة واحدة على الأقل ضمن education.");
  }

  return rows.map((row, index) => {
    if (!validEducation([row]) || !episodeKeys.some((key) => row[key]?.trim())) {
      throw new Error("راجع الحقول والروابط في الحلقة رقم " + (index + 1) + ".");
    }
    return episodeFields(row);
  });
}

export function episodeIdentity(item) {
  const reel = instagramReel(item.instagram);
  return reel ? "reel:" + reel.split("/").filter(Boolean).at(-1) :
    youtubeVideo(item.youtube) || "fields:" + JSON.stringify(episodeFields(item));
}

export function newEpisodes(existing, incoming) {
  const seen = new Set(existing.map(episodeIdentity));
  return incoming.filter((episode) => {
    const identity = episodeIdentity(episode);
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
}

export function episodeFile(episodes) {
  return JSON.stringify({ education: episodes.map(episodeFields) }, null, 2) + "\n";
}
