import { NextRequest, NextResponse } from "next/server";
import { getMarkdownForPath } from "@/lib/markdown";

function parseQuality(params: string[]): number {
  for (const param of params) {
    const [key, value] = param.trim().split("=");
    if (key?.toLowerCase() === "q" && value !== undefined) {
      const q = Number.parseFloat(value);
      return Number.isNaN(q) ? 0 : q;
    }
  }
  return 1;
}

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader || !acceptHeader.toLowerCase().includes("text/markdown")) {
    return false;
  }

  let markdownQ = 0;
  let htmlQ = 0;

  for (const part of acceptHeader.split(",")) {
    const [rawType, ...params] = part.trim().split(";");
    const type = rawType?.trim().toLowerCase();
    if (!type) continue;

    const q = parseQuality(params);
    if (type === "text/markdown") {
      markdownQ = Math.max(markdownQ, q);
    } else if (type === "text/html") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  const { method } = request;
  if (method !== "GET" && method !== "HEAD") {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept");

  if (prefersMarkdown(accept)) {
    const { status, body } = getMarkdownForPath(request.nextUrl.pathname);
    return new NextResponse(method === "HEAD" ? null : body, {
      status,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  }

  const response = NextResponse.next();
  const existingVary = response.headers.get("vary");
  if (!existingVary) {
    response.headers.set("Vary", "Accept");
  } else if (!existingVary.toLowerCase().includes("accept")) {
    response.headers.set("Vary", `${existingVary}, Accept`);
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|opengraph-image|.*\\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff|woff2|otf|ttf|mp4|webm|css|js|map|json|xml|txt)$).*)",
  ],
};
