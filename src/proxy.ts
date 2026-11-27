
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export const proxy = auth((request) => {
  const user = request.auth?.user;
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(
        new URL("/login", request.url),
      );
    }

    if (user.role !== "admin") {
      return NextResponse.redirect(
        new URL("/", request.url),
      );
    }
  }

  if (pathname.startsWith("/my-posts") && !user) {
    return NextResponse.redirect(
      new URL("/login", request.url),
    );
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/my-posts/:path*"],
};
