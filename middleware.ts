import { NextResponse, type NextRequest } from "next/server";

// Old campaign links keep working.
export function middleware(request: NextRequest) {
	if (request.nextUrl.pathname === "/promo") return NextResponse.redirect(new URL("/pricing", request.url), 307);
	const response = NextResponse.next();
	response.headers.set("x-fernly-region", request.headers.get("x-vercel-ip-country") ?? "unknown");
	return response;
}

export const config = { matcher: ["/promo", "/pricing"] };
