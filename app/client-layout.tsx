// app/client-layout.tsx
"use client";
import { useSession } from "next-auth/react";
import { Sidebar } from "./sidebar";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ClientLayout({
	children,
	pathname,
}: {
	children: React.ReactNode;
	pathname: string;
}) {
	const router = useRouter();

	// Check session status, and redirect to /not-found if not authenticated

	const showSidebar = ![
		"/login",
		"/company-registration",
		"/",
		"/work",
		"/contact",
	].includes(pathname);

	return (
		<div className="flex h-screen">
			{showSidebar && <Sidebar />}
			<div
				className={`flex-1 bg-white overflow-auto ${showSidebar ? "p-6" : ""}`}>
				{children}
			</div>
			<ToastContainer
				position="top-right"
				autoClose={3000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
				theme="dark"
			/>
		</div>
	);
}
