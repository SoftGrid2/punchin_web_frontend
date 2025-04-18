// app/client-layout.tsx
"use client";
import { Sidebar } from "./sidebar";
import { ToastContainer } from "react-toastify";

export default function ClientLayout({
	children,
	pathname,
}: {
	children: React.ReactNode;
	pathname: string;
}) {
	// Determine whether to show the sidebar based on pathname prop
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
