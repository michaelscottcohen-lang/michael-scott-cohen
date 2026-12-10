import { NextRequest, NextResponse } from "next/server";
import { calculatorPath, hasReaderLink, passName } from "@/lib/reader-access";

export async function GET(req: NextRequest, ctx: { params: Promise<{key: string}> }) {
  const { key } = await ctx.params;
  const valid = hasReaderLink(key);
  const res = NextResponse.redirect(new URL(valid ? calculatorPath : "/book-resources#calculator", req.url), 303);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  if (valid) res.cookies.set(passName, key, {
    path: calculatorPath, httpOnly: true, sameSite: "lax",
    secure: req.nextUrl.protocol === "https:", maxAge: 60*60*24*90,
  });
  return res;
}
