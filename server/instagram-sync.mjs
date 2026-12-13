import { createHash, timingSafeEqual } from "node:crypto";
import { instagramReel } from "./education.mjs";

const prefix = "instagram-reel:";
const series = /(?:^|[^\p{L}\p{N}_])#فكر_فيها(?![\p{L}\p{N}_])/u;
const arabicMarks = /[\u064b-\u065f\u0670\u0640]/g;
const imageTypes = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export function permitsCron(header, secret) {
  if (!secret || typeof header !== "string") return false;
  const digest = value => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(header), digest("Bearer " + secret));
}

export function reelEpisode(media) {
  if (!/^\d+$/.test(media?.id ?? "") || media.media_product_type !== "REELS") return null;
  const caption = typeof media.caption === "string" ? media.caption : "";
  if (!series.test(caption.replace(arabicMarks, ""))) return null;
  const instagram = instagramReel(media.permalink);
  if (!instagram) return null;

  const lines = caption.split(/\r?\n/).map(line => line.replace(/#[\p{L}\p{M}\p{N}_]+/gu, "").trim()).filter(Boolean);
  const titleAr = lines.find(line => /\p{Script=Arabic}/u.test(line))?.slice(0, 180) || "";
  const title = lines.find(line => /[a-z]/i.test(line) && !/\p{Script=Arabic}/u.test(line))?.slice(0, 180) || "";
  return {
    id: prefix + media.id,
    title: title || (titleAr ? "" : "Think it through"),
    titleAr: titleAr || (title ? "" : "فكّر فيها"),
    instagram,
    cover: "",
    publishedAt: media.timestamp || "",
  };
}

function reelCode(url) {
  return instagramReel(url).split("/").filter(Boolean).at(-1) || "";
}

export function mergeInstagramEpisodes(manual = [], synced = []) {
  const alreadyListed = new Set(manual.map(item => reelCode(item?.instagram)).filter(Boolean));
  return [
    ...manual,
    ...synced.filter(item => !alreadyListed.has(reelCode(item.instagram)))
      .sort((a, b) => a.publishedAt.localeCompare(b.publishedAt)),
  ];
}

export async function readInstagramEpisodes(supabase) {
  if (!supabase) return [];
  const { data, error } = await supabase.from("documents").select("value").like("key", prefix + "%");
  if (error) throw error;
  return (data ?? []).map(row => row.value);
}

async function graph(path, token, parameters, fetcher, host) {
  const url = new URL(path, host);
  url.search = new URLSearchParams(parameters);
  const response = await fetcher(url, {
    headers: { Authorization: "Bearer " + token },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Instagram API returned HTTP " + response.status);
  return response.json();
}

async function storeCover(supabase, id, source, fetcher) {
  if (!source) return "";
  const url = new URL(source);
  if (url.protocol !== "https:" || url.port || url.username || url.password ||
      !/(^|\.)(cdninstagram\.com|fbcdn\.net)$/.test(url.hostname)) return "";

  const response = await fetcher(url, { redirect: "error", signal: AbortSignal.timeout(7000) });
  const type = response.headers.get("content-type")?.split(";")[0];
  const extension = imageTypes[type];
  const limit = 4 * 1024 * 1024;
  if (!response.ok || !extension || !response.body || Number(response.headers.get("content-length")) > limit) return "";

  const chunks = [];
  const reader = response.body.getReader();
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return "";
    }
    chunks.push(value);
  }
  if (!size) return "";
  const fileName = "instagram-" + id + "." + extension;
  const bucket = supabase.storage.from("portfolio-media");
  const { error } = await bucket.upload(fileName, Buffer.concat(chunks), {
    contentType: type,
    cacheControl: "31536000",
    upsert: true,
  });
  if (error) throw error;
  return bucket.getPublicUrl(fileName).data.publicUrl;
}

export async function syncInstagramEpisodes({ supabase, token, username, accountId, fetcher = fetch }) {
  if (accountId && !/^\d+$/.test(accountId)) {
    throw new Error("INSTAGRAM_ACCOUNT_ID must be a numeric Instagram account ID.");
  }
  const host = accountId ? "https://graph.facebook.com" : "https://graph.instagram.com";
  const version = accountId ? "/v25.0" : "";
  const owner = accountId
    ? await graph(version + "/" + accountId, token, { fields: "id,username" }, fetcher, host)
    : await graph("/me", token, { fields: "user_id,username" }, fetcher, host);
  const id = accountId || String(owner.user_id ?? owner.id ?? "");
  if (!/^\d+$/.test(id) || owner.username?.toLowerCase() !== username.toLowerCase()) {
    throw new Error("Instagram token does not match the configured account.");
  }
  const stored = new Map((await readInstagramEpisodes(supabase)).map(item => [item.id, item]));
  const counts = { added: 0, coversRecovered: 0, coversUnavailable: 0 };
  let after;
  for (let page = 0; page < 10; page++) {
    const media = await graph(version + "/" + id + "/media", token, {
      fields: "id,caption,media_product_type,permalink,thumbnail_url,timestamp",
      limit: "50",
      ...(after ? { after } : {}),
    }, fetcher, host);
    for (const item of media.data ?? []) {
      const episode = reelEpisode(item);
      if (!episode || stored.get(episode.id)?.cover) continue;
      try {
        episode.cover = await storeCover(supabase, item.id, item.thumbnail_url, fetcher);
      } catch {
        // Publish a linked episode even when the optional cover cannot be copied.
      }
      if (item.thumbnail_url && !episode.cover) counts.coversUnavailable++;
      if (stored.has(episode.id) && !episode.cover) continue;
      const { error } = await supabase.from("documents").upsert(
        { key: episode.id, value: episode },
        { onConflict: "key" },
      );
      if (error) throw error;
      if (stored.has(episode.id)) counts.coversRecovered++;
      else counts.added++;
      stored.set(episode.id, episode);
    }
    const next = media.paging?.next && media.paging.cursors?.after;
    if (!next || next === after) break;
    after = next;
  }
  return counts;
}
