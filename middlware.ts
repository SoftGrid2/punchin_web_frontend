import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const token = request.cookies.get("token");
	const pathname = request.nextUrl.pathname;
	const url = request.nextUrl;

	const id = url.searchParams.get("id") || "";
	const companyId = url.searchParams.get("companyId") || "";
	const companyName = url.searchParams.get("companyName") || "";
	const role = url.searchParams.get("role") || "";

	const query = new URLSearchParams({
		id,
		companyId,
		companyName,
		role,
	});

	if (token && pathname.startsWith("/auth/panel/sso/admin")) {
		return NextResponse.redirect(
			new URL(`/dashboard?${query.toString()}`, request.url)
		);
	}

	// Redirect to not-found if not authenticated and trying to access protected routes
	if (!token && !pathname.startsWith("/auth")) {
		return NextResponse.redirect(new URL("/not-found", request.url));
	}

	return NextResponse.next();
}

// ✅ Apply middleware to all protected + auth routes
export const config = {
	matcher: [
		"/dashboard/:path*",
		"/company-registration/:path*",
		"/leave/:path*",
		"/attendance/:path*",
		"/employee/:path*",
		"/profile/:path*",
		"/auth/:path*",
	],
};
