import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const SUBSCRIPTION_TOKEN_COOKIE = "vd_sub_token";
export const SUBSCRIPTION_STATUS_COOKIE = "vd_sub_status";
export const ACCESS_HEADER = "x-vercel-daily-access";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete(ACCESS_HEADER);

  const token = request.cookies.get(SUBSCRIPTION_TOKEN_COOKIE)?.value;
  const status = request.cookies.get(SUBSCRIPTION_STATUS_COOKIE)?.value;
  const hasActiveSession = Boolean(token) && status === "active";

  requestHeaders.set(ACCESS_HEADER, hasActiveSession ? "granted" : "paywalled");

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/articles/:path*"],
};
