import { NextResponse, type NextRequest } from "next/server";

/** English lives at the root (/products) and Tamil under /ta. Both render from app/[lang]. */
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  if (/^\/ta(\/|$)/.test(url.pathname)) return NextResponse.next();
  if (/^\/en(\/|$)/.test(url.pathname)) {
    url.pathname = url.pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  url.pathname = url.pathname === "/" ? "/en" : `/en${url.pathname}`;
  return NextResponse.rewrite(url);
}

// Pages only: skip the API, build output and anything with a file extension.
export const config = { matcher: ["/((?!api/|_next/|.*\\.[a-z0-9]+$).*)"] };
