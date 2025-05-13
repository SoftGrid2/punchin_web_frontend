"use client";
import { useSession } from "next-auth/react";
import { Sidebar } from "./sidebar";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function ClientLayout({
	children,
	pathname,
}: {
	children: React.ReactNode;
	pathname: string;
}) {
	const router = useRouter();

	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 1024); // md breakpoint
		};

		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const showSidebar = ![
		"/login",
		"/company-registration",
		"/",
		"/work",
		"/contact",
	].includes(pathname);

	const mobileRestrictedRoutes = [
		"/dashboard",
		"/leave",
		"/attendance",
		"/employee",
		"/profile",
	];

	if (isMobile && mobileRestrictedRoutes.includes(pathname)) {
		return (
			<div className="flex items-center justify-center h-screen text-center px-4">
				<p className="text-lg font-semibold text-gray-700">
					This page is not available on mobile and tablet devices. Please use a
					desktop to access it.
				</p>
			</div>
		);
	}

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
