import type { ConferenceLink } from "@/data/conference";

export function withBasePath(path: string) {
  if (!path.startsWith("/")) return path;

  const base = import.meta.env.BASE_URL ?? "/";
  if (base === "/") return path;

  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${normalizedBase}${path}`;
}

export function resolveLinkHref(link: ConferenceLink, scope: "talk" | "speaker" | "global" = "global") {
  if (link.absolute_url) return link.absolute_url;
  if (link.relative_url) return withBasePath(link.relative_url);
  if (link.video) return link.video;
  if (link.file) {
    if (scope === "talk") return withBasePath(`/documents/slides/${link.file}`);
    if (scope === "speaker") return withBasePath(`/documents/bio/${link.file}`);
    return withBasePath(`/documents/${link.file}`);
  }

  return "#";
}
