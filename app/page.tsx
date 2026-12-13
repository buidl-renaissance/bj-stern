import { headers } from "next/headers";
import Site from "@/components/Site";
import { visibleMembers, type CityBlock } from "@/lib/members";
import { BLOCK_MEMBERS_URL } from "@/lib/published";

export const revalidate = 60;

async function loadBlock(): Promise<CityBlock | null> {
  try {
    const response = await fetch(BLOCK_MEMBERS_URL, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const data = (await response.json()) as { block?: CityBlock };
    return data.block ?? null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const headerList = await headers();
  const requestHost = headerList.get("x-forwarded-host") || headerList.get("host") || "";
  const block = await loadBlock();
  const members = visibleMembers(block?.members ?? [], requestHost);

  return <Site blockName={block?.name ?? "Russell Industrial Center"} members={members} />;
}
