import test from "node:test";
import assert from "node:assert/strict";
import {
  mergeInstagramEpisodes, permitsCron, reelEpisode, syncInstagramEpisodes,
} from "../server/instagram-sync.mjs";

const reel = {
  id: "10001",
  caption: "المصفوفة\nArray\n#فكّر_فيها",
  media_product_type: "REELS",
  permalink: "https://www.instagram.com/reel/array_example/",
  thumbnail_url: "https://scontent.cdninstagram.com/example.jpg",
  timestamp: "2026-12-12T12:00:00Z",
};

test("filters by the series hashtag and preserves manual entries", () => {
  const episode = reelEpisode(reel);
  assert.equal(episode.title, "Array");
  assert.equal(episode.titleAr, "المصفوفة");
  assert.equal(reelEpisode({ ...reel, caption: "#فكر_فيها_قديم" }), null);
  assert.equal(reelEpisode({ ...reel, media_product_type: "FEED" }), null);
  const manual = { ...episode, instagram: episode.instagram + "?source=manual", title: "Edited" };
  assert.deepEqual(mergeInstagramEpisodes([manual], [episode]), [manual]);
  assert.equal(permitsCron("Bearer secret", "secret"), true);
  assert.equal(permitsCron("Bearer wrong", "secret"), false);
  assert.equal(permitsCron("Bearer ", ""), false);
});

test("matches the account, saves the cover, and skips a repeated run", async () => {
  const entries = new Map();
  let uploads = 0;
  const supabase = {
    from: () => ({
      select: () => ({ like: async () => ({ data: [...entries.values()].map(value => ({ value })) }) }),
      upsert: async ({ key, value }) => { entries.set(key, value); return {}; },
    }),
    storage: { from: () => ({
      upload: async () => { uploads++; return {}; },
      getPublicUrl: name => ({ data: { publicUrl: "https://storage.example/" + name } }),
    }) },
  };
  const fetcher = async (url, options) => {
    if (url.hostname === "scontent.cdninstagram.com") {
      return new Response(Uint8Array.of(255, 216, 255), { headers: { "Content-Type": "image/jpeg" } });
    }
    assert.equal(options.headers.Authorization, "Bearer test-token");
    if (url.pathname === "/me") {
      return Response.json({ user_id: "42", username: "itsfouad1" });
    }
    assert.equal(url.pathname, "/42/media");
    return Response.json({ data: [reel, { ...reel, id: "10002", caption: "Off topic" }] });
  };
  const config = { supabase, token: "test-token", username: "itsfouad1", fetcher };
  assert.equal((await syncInstagramEpisodes(config)).added, 1);
  assert.equal(entries.get("instagram-reel:10001").cover, "https://storage.example/instagram-10001.jpg");
  assert.equal((await syncInstagramEpisodes(config)).added, 0);
  assert.equal(uploads, 1);
  await assert.rejects(syncInstagramEpisodes({ ...config, username: "other" }), /does not match/);
});
