"use client"; // Ensure this runs on the client side

import { Sidebar } from "./sidebar";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { ToastContainer } from "react-toastify";

export default function ClientLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();

	// Memoized condition to determine whether to show the sidebar
	const showSidebar = useMemo(
		() =>
			!["/login", "/company-registration", "/", "/work", "/contact"].includes(
				pathname
			),
		[pathname]
	);

	return (
		<div className="flex h-screen">
			{/* Sidebar only if showSidebar is true */}
			{showSidebar && <Sidebar />}
			{/* Main content area */}
			<div
				className={`flex-1 bg-white overflow-auto ${showSidebar ? "p-6" : ""}`}>
				{children}
			</div>{" "}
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
