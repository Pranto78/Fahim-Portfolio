import { timingSafeEqual } from "crypto";

/** True only when the request carries the shared CONTROL_SECRET (16+ chars) used by remoteControl. */
export function isControlRequest(req: Request): boolean {
  const secret = process.env.CONTROL_SECRET;
  const given = req.headers.get("x-control-secret");
  if (!secret || secret.length < 16 || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}
