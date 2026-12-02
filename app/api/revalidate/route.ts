import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isControlRequest } from "@/lib/content/control-auth";

// remoteControl calls this after a save so the site rebuilds its pages. Secret-protected.
export async function POST(req: Request) {
  if (!isControlRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
