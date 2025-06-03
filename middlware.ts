import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const token = request.cookies.get("token");

	// If token is missing, redirect to not-found page immediately
	if (!token) {
		return NextResponse.redirect(new URL("/not-found", request.url));
	}

	return NextResponse.next(); // Allow the request to proceed if token is present
}

// Only apply the middleware to the relevant routes
export const config = {
	matcher: [
		"/dashboard/:path*",
		"/company-registration/:path*",
		"/leave/:path*",
		"/attendance/:path*",
		"/employee/:path*",
		"/profile",
		"/profile/:path*",
	],
};
