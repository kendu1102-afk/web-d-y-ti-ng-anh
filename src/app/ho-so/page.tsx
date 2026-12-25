"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/client";
import { Buddy } from "@/components/art";
export default function Profiles() {
  const { me, pick } = useApp(); const router = useRouter();
  return <div className="mx-auto max-w-3xl px-4 py-10 text-center"><h1 className="text-4xl font-bold">Hôm nay ai học nào?</h1><div className="mt-8 flex flex-wrap justify-center gap-4">{me?.learners.map((l) => <button key={l.id} className="opt !grid w-44 place-items-center !text-center" onClick={() => { pick(l.id); router.push("/hoc"); }}><Buddy who={l.settings.companion} hat={l.settings.hat} wear={l.settings.wear} size={110} /><b className="text-xl">{l.nickname}</b><span className="text-sm font-normal text-muted">{l.age_group} tuổi</span></button>)}</div><p className="mt-8 flex justify-center gap-3"><Link className="btn btn-soft" href="/bat-dau">Thêm hồ sơ</Link><Link className="btn btn-soft" href="/phu-huynh">Khu vực phụ huynh</Link></p></div>;
}
