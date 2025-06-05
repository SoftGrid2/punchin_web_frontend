"use client";
import dynamic from "next/dynamic";

// Dynamically import Login and ensure it's only rendered client-side
const Login = dynamic(() => import("app/login"), { ssr: false });

export default function LoginPage() {
	return (
		<div className="">
			<Login />
		</div>
	);
}
