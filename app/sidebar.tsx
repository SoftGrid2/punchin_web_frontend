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
	NotebookText,
} from "lucide-react";
import Link from "next/link";
import { cn } from "../src/lib/utils";
import { Avatar, AvatarImage } from "@/components/main/avatar";
import { getCompanyProfile, logout } from "utils/api";
import { extractOriginalQueryParams } from "utils/helper/queryUtils";
import Cookies from "js-cookie";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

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
		localStorage.clear();
		sessionStorage.clear();

		document.cookie.split(";").forEach((cookie) => {
			const cookieName = cookie.split("=")[0].trim();
			document.cookie = `${cookieName}=;expires=${new Date(
				0
			).toUTCString()};path=/`;
		});

		// Redirect to login page
		window.location.href = "/auth/panel/sso/admin";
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
	const adminRole = "Admin";

	const mailtoLink = `mailto:zynotexventures@gmail.com?subject=Assistance Required with Company Profile&body=Dear Zynotex Ventures Support Team,%0D%0A%0D%0AI hope this message finds you well.%0D%0A%0D%0AI am reaching out to request assistance regarding our company profile on your platform.%0D%0A%0D%0APlease find my details below:%0D%0AUser ID: ${userId}%0D%0ACompany ID: ${companyId}%0D%0AIssue: Assistance Required with Company Profile%0D%0A%0D%0AKindly let me know how I can proceed or if any further information is required.%0D%0A%0D%0AThank you for your support.%0D%0A%0D%0ABest regards,%0D%0A[Your Name]`;

	useEffect(() => {
		const savedUser = Cookies.get("userInfo");
		if (savedUser) {
			const parsed = JSON.parse(savedUser);
			useUserStore.getState().setUser(parsed); // ✅ Set Zustand from storage
		}
	}, []);

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	useEffect(() => {
		const fetchCompanyProfile = async () => {
			try {
				if (!companyId) {
					console.error("❌ Company ID is missing");
					return;
				}
				const data = await getCompanyProfile(companyId);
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
		triggerRefresh();
	}, [companyId]);

	return (
		<div className="w-60 h-full bg-indigo-600 text-white flex flex-col">
			{/* User Profile */}
			<div className="p-6 flex justify-center items-center">
				<Link
					href={`/profile${getQueryParams()}`}
					className="flex items-center justify-center w-52 hover:bg-indigo-500 cursor-pointer rounded-lg p-3 transition">
					{/* Avatar */}
					<div className="relative w-40  rounded-full overflow-hidden flex items-center justify-center">
						<Avatar>
							<AvatarImage
								src={adminProfileImage || "/default-avatar.jpg"} // Fallback image
								alt={adminName}
								className="rounded-full object-cover bg-gray-100"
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
					<NavItem
						baseHref="/policy"
						icon={<NotebookText className="h-5 w-5" />}
						label="Policy"
						active={pathname.startsWith("/attendance-policy")}
						queryParams={getQueryParams()}
					/>
				</nav>

				{/* Help & Logout at Bottom */}
				<div className="mt-auto">
					<h4 className="text-md font-medium text-white/70 mb-2">Support</h4>

					<NavItem
						baseHref={mailtoLink}
						icon={<HelpCircleIcon className="h-5 w-5" />}
						label="Help"
						active={false}
					/>
					<NavItem
						baseHref="/auth/panel/sso/admin"
						icon={<LogOutIcon className="h-5 w-5" />}
						label="Logout"
						active={false}
						onClick={(e) => {
							e.preventDefault();
							handleLogout();
						}}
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
	onClick?: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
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
