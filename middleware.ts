import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const token = request.cookies.get("token")?.value || "";
	const id = request.cookies.get("id")?.value || "";
	const companyId = request.cookies.get("companyId")?.value || "";
	const companyName = request.cookies.get("companyName")?.value || "";
	const role = request.cookies.get("role")?.value || "";

	const pathname = request.nextUrl.pathname;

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
