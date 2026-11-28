import { NextResponse } from "next/server";
import { add, read } from "@/lib/store";
export const dynamic = "force-dynamic";
const IDS = ["clarity", "trust", "intent"];
const ok = v => Number.isInteger(v) && v >= 1 && v <= 5;
const hits = globalThis.__gcHits || (globalThis.__gcHits = []);   // per-instance request cap; no IPs kept
const limited = () => { const now = Date.now(); while (hits.length && now - hits[0] > 60000) hits.shift(); if (hits.length >= 60) return true; hits.push(now); return false; };
const err = (m, s) => NextResponse.json({ error: m }, { status: s });
export async function GET() {
  try { return NextResponse.json(await read(), { headers: { "Cache-Control": "no-store" } }); } catch { return err("unavailable", 503); }
}
export async function POST(req) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return err("forbidden", 403);
  if (!(req.headers.get("content-type") || "").includes("application/json")) return err("bad type", 415);
  if (limited()) return err("slow down", 429);
  const raw = await req.text();
  if (raw.length > 1000) return err("too large", 413);
  let b; try { b = JSON.parse(raw); } catch { return err("bad json", 400); }
  if (!b || typeof b !== "object" || Array.isArray(b)) return err("invalid", 400);
  if (b.website) return NextResponse.json({ ok: true });            // honeypot: silently drop bots
  const { A, B } = b.ratings && typeof b.ratings === "object" ? b.ratings : {};
  if (!["AB", "BA"].includes(b.order) || !A || !B || !IDS.every(i => ok(A[i]) && ok(B[i]))) return err("invalid", 400);
  const f = { n: 1, ["order_" + b.order]: 1 }; let sa = 0, sb = 0;
  IDS.forEach(i => { f["A_" + i] = A[i]; f["B_" + i] = B[i]; sa += A[i]; sb += B[i]; });
  f.dsum = sb - sa; f.dsq = (sb - sa) ** 2;
  try { await add(f); return NextResponse.json({ ok: true }); } catch { return err("unavailable", 503); }
}
