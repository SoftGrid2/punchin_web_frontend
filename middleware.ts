import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function parseJwt(token: string) {
	try {
		const base64Url = token.split(".")[1];
		const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
		const jsonPayload = decodeURIComponent(
			atob(base64)
				.split("")
				.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
				.join("")
		);
		return JSON.parse(jsonPayload);
	} catch {
		return {};
	}
}

export function middleware(request: NextRequest) {
	const token = request.cookies.get("token")?.value || "";
	let id = "";
	let companyId = "";
	let companyName = "";
	let role = "";

	if (token) {
		const payload = parseJwt(token);
		id = payload.id || "";
		companyId = payload.companyId || "";
		companyName = payload.companyName || "";
		role = payload.role || "";
	}

	const pathname = request.nextUrl.pathname;

	const query = new URLSearchParams({
		id,
		companyId,
		companyName,
		role,
	});

	const redirectUrl = `${request.nextUrl.origin}/dashboard?${query.toString()}`;

	if (token && pathname.startsWith("/auth/panel/sso/admin")) {
		return NextResponse.redirect(redirectUrl);
	}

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
