import { NextResponse } from "next/server";
import { buildResult, runPsi } from "@/lib/diagnostico/analyze";
import { fetchPage } from "@/lib/diagnostico/fetch-page";
import { isOwnHost, ownSiteResult } from "@/lib/diagnostico/own-hosts";
import { consumeAnalysis } from "@/lib/diagnostico/rate-limit";
import { DiagError, parseTarget, assertPublicHost, type DiagErrorCode } from "@/lib/diagnostico/safe-url";

export const runtime = "nodejs";
export const maxDuration = 60;

const MESSAGES: Record<DiagErrorCode, [string, number]> = {
  invalid: ["Não conseguimos abrir esse endereço. Confira se está certo.", 400],
  unreachable: ["Não conseguimos abrir esse endereço. Confira se está certo.", 422],
  forbidden: ["Esse endereço não é permitido.", 400],
  timeout: ["O site demorou demais para responder.", 504],
};

const fail = (code: DiagErrorCode) => NextResponse.json({ error: MESSAGES[code][0] }, { status: MESSAGES[code][1] });

export async function POST(req: Request) {
  let body: { url?: unknown; apelido?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("invalid");
  }
  if (typeof body.apelido === "string" && body.apelido.trim()) return fail("invalid");

  let target: URL;
  try {
    target = parseTarget(body?.url);
  } catch (e) {
    return fail(e instanceof DiagError ? e.code : "invalid");
  }

  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "local";
  if ((await consumeAnalysis(ip)).blocked) {
    return NextResponse.json({ error: "Muitas análises seguidas. Tente de novo em uma hora." }, { status: 429 });
  }

  if (isOwnHost(target)) return NextResponse.json(ownSiteResult(target));

  try {
    await assertPublicHost(target);
  } catch (e) {
    return fail(e instanceof DiagError ? e.code : "invalid");
  }

  const psi = runPsi(target.toString());
  try {
    const page = await fetchPage(target);
    return NextResponse.json(buildResult(page.finalUrl, page.html, page.headers, await psi));
  } catch (e) {
    return fail(e instanceof DiagError ? e.code : "unreachable");
  }
}
