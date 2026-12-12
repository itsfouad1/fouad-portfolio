import { handleRequest } from "../server/index.mjs";

export default async function portfolio(req, res) {
  const source = new URL(req.url, "http://local");
  const route = req.query?.__route ?? source.searchParams.get("__route");
  const media = req.query?.__media ?? source.searchParams.get("__media");
  if (typeof route === "string" && /^[a-z]+$/.test(route)) {
    req.url = "/api/" + route;
  } else if (typeof media === "string" && /^[a-f0-9]{40}\.(png|jpg|webp|pdf)$/.test(media)) {
    req.url = "/media/" + media;
  }
  return handleRequest(req, res);
}
