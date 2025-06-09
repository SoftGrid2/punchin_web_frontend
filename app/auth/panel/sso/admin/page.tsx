"use client";
import Cookies from "js-cookie";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Dynamically import Login and ensure it's only rendered client-side
const Login = dynamic(() => import("app/login"), { ssr: false });

export default function LoginPage() {
	const router = useRouter();

	// Read user info from cookies
	const token = Cookies.get("token");
	const id = Cookies.get("id");
	const companyId = Cookies.get("companyId");
	const companyName = Cookies.get("companyName");
	const role = Cookies.get("role");

	useEffect(() => {
		if (token) {
			const redirectUrl = `/dashboard?id=${id}&companyId=${companyId}&companyName=${encodeURIComponent(
				companyName ?? ""
			)}&role=${encodeURIComponent(role ?? "")}`;

			router.replace(redirectUrl);
		}
	}, [token, id, companyId, companyName, role, router]);

	if (token) {
		// Optionally show a loading spinner here while redirecting
		return null;
	}

	return (
		<div className="">
			<Login />
		</div>
	);
}
