import { NextResponse } from "next/server";
import { isControlRequest } from "@/lib/content/control-auth";
import { getDefaultContent } from "@/lib/content/defaults";

export const dynamic = "force-dynamic";

// remoteControl reads the hardcoded content from here. Secret-protected.
export async function GET(req: Request) {
  if (!isControlRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getDefaultContent(), { headers: { "Cache-Control": "no-store" } });
}
