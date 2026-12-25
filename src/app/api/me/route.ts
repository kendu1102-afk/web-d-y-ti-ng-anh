import { q } from "@/lib/db";
import { mailReady } from "@/lib/mail";
import { currentUser, route } from "@/lib/server";

export const GET = route(async () => {
  const user = await currentUser();
  const learners = user ? await q("select id,nickname,age_group,level,settings from learners where user_id=$1 order by created_at", [user.id]) : [];
  return { user, learners, aiConfigured: !!process.env.ANTHROPIC_API_KEY, mailConfigured: mailReady() };
});
