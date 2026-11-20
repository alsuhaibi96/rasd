import { NextResponse } from "next/server";
import { acknowledgeAlert } from "@/lib/repo";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const alert = await acknowledgeAlert(Number((await params).id), "operator");
  if (!alert) return NextResponse.json({ error: "التنبيه غير موجود أو تم تأكيده مسبقًا" }, { status: 409 });
  return NextResponse.json(alert);
}
