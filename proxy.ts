import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, passcodeToken, safeEqual } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const passcode = process.env.APP_PASSCODE;
  const cookie = request.cookies.get(AUTH_COOKIE)?.value;
  if (passcode && cookie && safeEqual(cookie, await passcodeToken(passcode))) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except the unlock screen, static files and PWA assets.
  matcher: [
    "/((?!unlock|_next/static|_next/image|icons/|manifest.webmanifest|favicon.ico|apple-icon|icon).*)",
  ],
};
