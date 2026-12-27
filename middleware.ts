import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const hostname = req.headers.get("host") || "";
  const host = hostname.split(":")[0];

  // Local development (localhost, LAN IPs): never redirect.
  const isLocal = host === "localhost" || host === "127.0.0.1" || /^\d+\.\d+\.\d+\.\d+$/.test(host);

  // If NOT www → redirect to www. No host: the server itself asks for a picture to make it smaller.
  if (hostname && !isLocal && !hostname.startsWith("www.")) {
    return NextResponse.redirect(
      new URL(`https://www.${hostname}${url.pathname}${url.search}`),
      308 // permanent, so search engines treat www as the main address
    );
  }

  return NextResponse.next();
}

// Apply to all routes
export const config = {
  matcher: "/:path*",
};
