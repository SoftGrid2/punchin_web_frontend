"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useUserStore } from "../utils/store/useAuthStore";
import {
	CalendarIcon,
	LayoutDashboard,
	UserRound,
	Clock,
	HelpCircleIcon,
	LogOutIcon,
} from "lucide-react";
import Link from "next/link";
import { cn } from "../src/lib/utils";
import { Avatar, AvatarImage } from "@/components/main/avatar";
import { getCompanyProfile, logout } from "utils/api";
import HelpModal from "./helpModel";

export function Sidebar() {
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const companyId = searchParams.get("companyId");
	const userId = searchParams.get("id");
	const getQueryParams = useUserStore((state) => state.getQueryParams);
	const [showHelpModal, setShowHelpModal] = useState(false);
	const [admins, setAdmins] = useState<
		{
			profileImage: string | null;
			id: string;
			name: string;
			email: string;
			phoneNo?: string;
			address?: string;
		}[]
	>([]);

	const handleLogout = async () => {
		localStorage.clear(); // ✅ Clears all localStorage data
		sessionStorage.clear(); // ✅ Clears session storage (if used)
		document.cookie.split(";").forEach((cookie) => {
			document.cookie = cookie
				.replace(/^ +/, "")
				.replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
		}); // ✅ Clears all cookies (if used)

		window.location.href = "/login";
	};

	const [companyInfo, setCompanyInfo] = useState({
		name: "N/A",
		address: "N/A",
		url: "N/A",
		branch: "N/A",
		phone: "N/A",
		email: "N/A",
	});

	// Fetch Admin details
	const adminId = admins[0]?.id || "N/A";
	const adminName = admins[0]?.name || "N/A";
	const adminProfileImage = admins[0]?.profileImage || "/p.jpg"; // Default avatar
	const adminRole = "Admin"; // Defaulting role since it's not in API

	useEffect(() => {
		const savedUser = localStorage.getItem("userInfo");
		if (savedUser) {
			const parsed = JSON.parse(savedUser);
			useUserStore.getState().setUser(parsed); // ✅ Set Zustand from storage
		}
	}, []);

	useEffect(() => {
		const fetchCompanyProfile = async () => {
			try {
				console.log("🔍 Fetching company profile for ID:", companyId);
				if (!companyId) {
					console.error("❌ Company ID is missing");
					return;
				}
				const data = await getCompanyProfile(companyId);
				console.log("📦 Fetched data:", data);
				if (data) {
					setCompanyInfo({
						name: data.companyName || "N/A",
						address: data.address || "N/A",
						url: data.website || "N/A",
						branch: data.branch || "N/A",
						phone: data.phone || "N/A",
						email: data.email || "N/A",
						
					});
					setAdmins(data.admins || []);
				} else {
					console.error("❌ No data received from API");
				}
			} catch (error) {
				console.error("❌ Error fetching company profile:", error);
			}
		};

		fetchCompanyProfile();
	}, [companyId]);

	return (
		<div className="w-60 h-full bg-indigo-600 text-white flex flex-col">
			{/* User Profile */}
			<div className="p-6 flex justify-center items-center">
				<Link
					href={`/profile${getQueryParams()}`}
					className="flex items-center justify-center w-52 hover:bg-indigo-500 cursor-pointer rounded-lg p-3 transition">
					{/* Avatar */}
					<div className="relative h-16 w-16 rounded-full overflow-hidden flex items-center justify-center">
						<Avatar>
							<AvatarImage
								src={adminProfileImage || "/default-avatar.jpg"} // Fallback image
								alt={adminName}
								width={100}
								height={100}
							/>
						</Avatar>
					</div>

					{/* Admin Name & Role */}
					<div className="ml-3 text-left">
						<h3 className="font-medium text-md truncate">
							{adminName || "N/A"}
						</h3>
						<p className="text-sm text-white/70">{adminRole || "Admin"}</p>
					</div>
				</Link>
			</div>

			{/* Sidebar Menu */}
			<div className="px-6 py-4 flex flex-col flex-grow">
				<h4 className="text-md font-medium text-white/70 mb-2">Tools</h4>
				<nav className="space-y-1 text-md w-52">
					<NavItem
						baseHref="/dashboard"
						icon={<LayoutDashboard className="h-5 w-5" />}
						label="Dashboard"
						active={pathname.startsWith("/dashboard")}
						queryParams={getQueryParams()}
					/>
					<NavItem
						baseHref="/employee"
						icon={<UserRound className="h-5 w-5" />}
						label="Employee"
						active={pathname.startsWith("/employee")}
						queryParams={getQueryParams()}
					/>
					<NavItem
						baseHref="/attendance"
						icon={<CalendarIcon className="h-5 w-5" />}
						label="Attendance"
						active={pathname.startsWith("/attendance")}
						queryParams={getQueryParams()}
					/>
					<NavItem
						baseHref="/leave"
						icon={<Clock className="h-5 w-5" />}
						label="Leave"
						active={pathname.startsWith("/leave")}
						queryParams={getQueryParams()}
					/>
				</nav>

				{/* Help & Logout at Bottom */}
				<div className="mt-auto">
					<h4 className="text-md font-medium text-white/70 mb-2">Support</h4>

					<NavItem
						baseHref="#"
						icon={<HelpCircleIcon className="h-5 w-5" />}
						label="Help"
						active={false}
						onClick={() => setShowHelpModal(true)} // ✅ open modal
					/>
					{userId && companyId && (
						<HelpModal
							open={showHelpModal}
							onClose={() => setShowHelpModal(false)}
							userId={userId}
							companyId={companyId}
						/>
					)}
					<NavItem
						baseHref="/logout"
						icon={<LogOutIcon className="h-5 w-5" />}
						label="Logout"
						active={pathname.startsWith("/logout")}
						queryParams={getQueryParams()}
						onClick={handleLogout}
					/>
				</div>
			</div>
		</div>
	);
}

function NavItem({
	baseHref,
	icon,
	label,
	active,
	queryParams = "",
	onClick,
}: {
	baseHref: string;
	icon: React.ReactNode;
	label: string;
	active: boolean;
	queryParams?: string;
	onClick?: () => void;
}) {
	return (
		<Link
			href={`${baseHref}${queryParams}`}
			onClick={onClick}
			className={cn(
				"flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
				active
					? "bg-white/20 text-white font-semibold"
					: "text-white/70 hover:bg-white/10 hover:text-white"
			)}>
			{icon}
			{label}
		</Link>
	);
}
