import { q } from "@/lib/db";
import { route } from "@/lib/server";

export const dynamic = "force-dynamic";
export const GET = route(async () => ({
  items: await q("select id,kind,level,ages,position,status,data from content where status='published' order by kind, position, id"),
}));
