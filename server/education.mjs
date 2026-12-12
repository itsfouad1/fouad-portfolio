export function instagramReel(value) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value.trim());
    if (
      url.protocol === "https:" &&
      ["instagram.com", "www.instagram.com"].includes(url.host) &&
      !url.username &&
      !url.password &&
      /^\/reels?\/[\w-]+\/?$/.test(url.pathname)
    ) {
      return url.origin + url.pathname;
    }
  } catch {
    return "";
  }
  return "";
}

export function youtubeVideo(value) {
  if (typeof value !== "string") return "";
  let url;
  try {
    url = new URL(value.trim());
  } catch {
    return "";
  }
  if (url.protocol !== "https:" || url.port || url.username || url.password) return "";
  let id;
  if (url.hostname === "youtu.be") {
    id = url.pathname.match(/^\/([^/]+)\/?$/)?.[1];
  } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
    id = url.pathname === "/watch"
      ? url.searchParams.get("v")
      : url.pathname.match(/^\/shorts\/([^/]+)\/?$/)?.[1];
  }
  if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id)) return "";
  return "https://www.youtube.com/watch?v=" + id;
}

export function validEducation(items) {
  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        item &&
        !Array.isArray(item) &&
        typeof item === "object" &&
        ["title", "titleAr", "cover", "instagram", "youtube"].every(
          (key) => item[key] === undefined || typeof item[key] === "string",
        ) &&
        (item.instagram === undefined ||
          !item.instagram.trim() ||
          Boolean(instagramReel(item.instagram))) &&
        (item.youtube === undefined ||
          !item.youtube.trim() ||
          Boolean(youtubeVideo(item.youtube))) &&
        (item.cover === undefined ||
          !item.cover.trim() ||
          validCover(item.cover)),
    )
  );
}

function validCover(value) {
  if (/^\/(?![\/\\])[^\\]*$/.test(value)) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
