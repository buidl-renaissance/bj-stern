import { SELF_SLUG } from "@/lib/published";

export type BlockMember = {
  slug: string;
  name: string;
  websiteUrl: string;
  logoUrl: string;
};

export type CityBlock = {
  slug: string;
  name: string;
  members: BlockMember[];
};

function hostname(value: string): string {
  try {
    return new URL(value).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

export function isThisSite(member: BlockMember, requestHost = ""): boolean {
  if (member.slug === SELF_SLUG) return true;

  const memberHost = hostname(member.websiteUrl);
  const current = requestHost.split(":")[0].replace(/^www\./, "").toLowerCase();

  if (memberHost && current && memberHost === current) return true;
  if (memberHost === "bj-stern.vercel.app" || memberHost.startsWith("bj-stern.")) return true;
  if (member.slug.replace(/[^a-z0-9]/gi, "").toLowerCase() === "bjstern") return true;

  return false;
}

export function visibleMembers(members: BlockMember[], requestHost = ""): BlockMember[] {
  return members.filter((member) => member.websiteUrl && member.name && !isThisSite(member, requestHost));
}
