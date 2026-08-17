import type { ConferenceLink } from "@/data/conference";

export function resolveLinkHref(link: ConferenceLink, scope: "talk" | "speaker" | "global" = "global") {
  if (link.absolute_url) return link.absolute_url;
  if (link.relative_url) return link.relative_url;
  if (link.video) return link.video;
  if (link.file) {
    if (scope === "talk") return `/documents/slides/${link.file}`;
    if (scope === "speaker") return `/documents/bio/${link.file}`;
    return `/documents/${link.file}`;
  }

  return "#";
}
