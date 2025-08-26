import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // redirect to path
  if (request.nextUrl.pathname === "/prof")
    return NextResponse.redirect(new URL("/profile", request.url));

  // redirect path content
  if (request.nextUrl.pathname === "/hello")
    return NextResponse.rewrite(new URL("/goodbye", request.url));

  const response = NextResponse.next();

  // set cookie
  const themePref = request.cookies.get("theme");
  if (!themePref) {
    response.cookies.set("theme", "dark");
  }

  // set header
  response.headers.set("custom-header", "custom-value");

  return response;
}
