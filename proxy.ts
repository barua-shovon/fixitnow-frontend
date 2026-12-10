import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";
import { jwtUtils } from "./utils/jwt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getNewAccessToken } from "./service/refreshToken";

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  const cookiesStore = await cookies();

  const AUTH_ROUTES = ["/login", "/register"];
  const PUBLIC_ROUTES = ["/", "/service", "/technicians"];
  const pathname = request.nextUrl.pathname;
  let accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let decodedAccessToken = accessToken
    ? jwtUtils.verifyToken(accessToken, process.env.JWT_ACCESS_SECRET as string)
    : null;

  const decodedRefreshToken = refreshToken
    ? jwtUtils.verifyToken(
        refreshToken,
        process.env.JWT_REFRESH_SECRET as string,
      )
    : null;

  let userRole = null;

  //! Getting accessToken using refreshToken
  if (!decodedAccessToken?.success && decodedRefreshToken?.success) {
    //* accessToken has expired but refreshToken is valid. get access token from backend
    const result = await getNewAccessToken();
 
    if (result.success) {
      const newAccessToken = result.data.accessToken;

      cookiesStore.set("accessToken", newAccessToken, {
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        sameSite: "lax",
      });

      accessToken = newAccessToken;
      decodedAccessToken = accessToken
        ? jwtUtils.verifyToken(
            accessToken,
            process.env.JWT_ACCESS_SECRET as string,
          )
        : null;
    }
  }

  //! after login navigation based on role
  if (!decodedAccessToken?.success) {
    // token has expired
    cookiesStore.delete("accessToken");
    // return NextResponse.redirect(new URL("/login", request.url));
  }

  if (decodedAccessToken?.success) {
    userRole = (decodedAccessToken.data as JwtPayload).role;
  }

  if (accessToken && AUTH_ROUTES.includes(pathname)) {
    if (userRole === "CUSTOMER") {
      return NextResponse.redirect(new URL("/dashboard/customer", request.url));
    } else if (userRole === "TECHNICIAN") {
      return NextResponse.redirect(
        new URL("/dashboard/technician", request.url),
      );
    } else if (userRole === "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard/admin", request.url));
    }
  }

  //! Authenticated pages protection : Authorization not handled yet
  const isPublic = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  if (!accessToken && !isPublic && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  //! Authorization | role based protected route
  if (pathname.startsWith("/dashboard/customer") && userRole !== "CUSTOMER") {
    return NextResponse.redirect(new URL("/not-found", request.url));
  } else if (
    pathname.startsWith("/dashboard/technician") &&
    userRole !== "TECHNICIAN"
  ) {
    return NextResponse.redirect(new URL("/not-found", request.url));
  } else if (pathname.startsWith("/dashboard/admin") && userRole !== "ADMIN") {
    return NextResponse.redirect(new URL("/not-found", request.url));
  }

   // return NextResponse.redirect(new URL("/", request.url));
  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: [
    // catch all requests except for the ones that match the following patterns
    // Exclude API routes, static files, image optimizations, and .png files
    "/((?!api|_next/static|favicon.ico|_next/image|.*\\.(?:png|jpg|jpeg|webp|svg|gif|ico)$).*)",
  ],
};
