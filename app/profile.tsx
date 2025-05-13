// app/profile/Profile.tsx
"use client";
import { useEffect, useState } from "react";
import { Camera, Edit } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/main/card";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Separator } from "../src/components/main/seperator";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/utilitycomponents/breadcrumb";
import Time from "../src/components/main/time";
import EditPersonalDialog from "../src/components/main/editDialog";
import EditCompanyDialog from "../src/components/main/editCompanyDialog";
import { getCompanyProfile, logout } from "utils/api";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import ProfileSkeleton from "@/components/ui/skeleton/ProfileSkeleton";

export default function Profile() {
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);

	useEffect(() => {
		const user = getUserFromCookie();
		if (user) {
			setCompanyId(user.companyId);
			setUserId(user.id);
		}
	}, []);
	const [personalDialogOpen, setPersonalDialogOpen] = useState(false);
	const [companyDialogOpen, setCompanyDialogOpen] = useState(false);
	const [adminData, setAdminData] = useState<
		{
			profileImage: string;
			id: string;
			name: string;
			email: string;
			phoneNo?: string;
			address?: string;
		}[]
	>([]);
	const adminId = adminData[0]?.id || "";
	const router = useRouter();

	const handleLogout = async () => {
		try {
			await logout();
			localStorage.removeItem("token");
			router.push("/login");
		} catch (error) {
			console.error("❌ Logout failed:", error);
		}
	};

	const [data, setData] = useState<{
		admins: {
			profileImage: string;
			id: string;
			name: string;
			email: string;
			phoneNo?: string;
			address?: string;
		}[];
		companyInfo: {
			name: string;
			address: string;
			url: string;
			branch: string;
			phone: string;
			email: string;
		};
	} | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		if (!companyId) {
			console.error("❌ Company ID is missing");
			setIsLoading(false);
			return;
		}

		const fetchCompanyProfile = async () => {
			try {
				console.log("🔍 Fetching company profile for ID:", companyId);
				const data = await getCompanyProfile(companyId);
				console.log("📦 Fetched data:", data);
				if (data) {
					setData({
						admins: data.admins || [],
						companyInfo: {
							name: data.companyName || "N/A",
							address: data.address || "N/A",
							url: data.website || "N/A",
							branch: data.branch || "N/A",
							phone: data.phone || "N/A",
							email: data.email || "N/A",
						},
					});
				} else {
					console.error("❌ No data received from API");
				}
			} catch (error) {
				console.error("❌ Error fetching company profile:", error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchCompanyProfile();
	}, [companyId]);

	const companyInfo = data?.companyInfo;
	const adminDataList = data?.admins || [];

	// Conditionally render the skeleton or the actual content
	if (isLoading) {
		return <ProfileSkeleton />;
	}

	return (
		<div className="flex-1 bg-background">
			<div className="container mx-auto">
				{/* Header */}
				<div className="flex justify-between items-center mb-4">
					<div>
						<h1 className="text-2xl font-semibold text-indigo-600">
							Employee Attendance
						</h1>
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem>
									<BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
								</BreadcrumbItem>
								<BreadcrumbItem>
									<span className="mx-2">/</span>
									<BreadcrumbLink href="/profile" className="text-indigo-600">
										Employee
									</BreadcrumbLink>
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
					</div>
					<Time />
				</div>

				{/* My Profile */}
				<h2 className="text-xl font-medium mb-4 text-indigo-600">My Profile</h2>

				{/* Profile Card */}
				<Card className="p-6 mb-6">
					<div className="flex items-center gap-4">
						<div className="relative">
							<Image
								src={adminDataList[0]?.profileImage || "/p.jpg"}
								alt="Profile Picture"
								width={80}
								height={80}
								className="rounded-full object-cover bg-gray-100"
							/>
							<Button
								size="icon"
								variant="outline"
								className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-white">
								<Camera className="h-3 w-3" />
								<span className="sr-only">Change profile picture</span>
							</Button>
						</div>
						<div>
							<h3 className="text-xl font-semibold">
								{adminDataList[0]?.name || "Admin Name"}
							</h3>
							<p className="text-muted-foreground">{companyInfo?.name}</p>
						</div>
					</div>
				</Card>

				{/* Basic Information */}
				<Card className="mb-6 overflow-hidden">
					<div className="flex justify-between items-center p-6 pb-4">
						<h3 className="text-xl font-semibold text-indigo-600">
							Basic Information
						</h3>
						{/* <Button
							className="bg-orange-500 hover:bg-orange-600"
							onClick={() => setPersonalDialogOpen(true)}>
							<Edit className="mr-2 h-4 w-4" />
							Edit
						</Button> */}
					</div>
					<Separator />
					<div className="w-full flex flex-wrap justify-between p-6">
						{adminDataList && adminDataList.length > 0 ? (
							<div className="w-full grid grid-cols-3 gap-12">
								<div>
									<p className="text-sm text-gray-500 mb-1">Admin ID</p>
									<p className="font-medium">{adminDataList[0].id}</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">Name</p>
									<p className="font-medium">{adminDataList[0].name}</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">Email Address</p>
									<p className="font-medium">{adminDataList[0].email}</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">Phone Number</p>
									<p className="font-medium">
										{adminDataList[0].phoneNo
											? `+91 ${adminDataList[0].phoneNo}`
											: "N/A"}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-500 mb-1">Address</p>
									<p className="font-medium">
										{adminDataList[0].address || "N/A"}
									</p>
								</div>
							</div>
						) : (
							<p className="text-gray-500 w-full text-center">
								No admin details available
							</p>
						)}
					</div>
				</Card>

				{/* Company Information */}
				<Card className="overflow-hidden">
					<div className="flex justify-between items-center p-6 pb-4">
						<h3 className="text-xl font-semibold text-indigo-600">
							Company Information
						</h3>
						{/* <Button
							className="bg-orange-500 hover:bg-orange-600"
							onClick={() => setCompanyDialogOpen(true)}>
							<Edit className="mr-2 h-4 w-4" />
							Edit
						</Button> */}
					</div>
					<Separator />
					<div className="w-full flex flex-wrap justify-between p-6">
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">Company Name</p>
							<p className="font-medium">{companyInfo?.name}</p>
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">
								Company Address
							</p>
							<p className="font-medium">{companyInfo?.address}</p>
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">Company URL</p>
							<p className="font-medium">{companyInfo?.url}</p>
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">
								Company Branch
							</p>
							<p className="font-medium">{companyInfo?.branch}</p>
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">Phone</p>
							<p className="font-medium">{companyInfo?.phone}</p>
						</div>
						<div className="w-full sm:w-1/3 mb-4">
							<p className="text-sm text-muted-foreground mb-1">Email</p>
							<p className="font-medium">{companyInfo?.email}</p>
						</div>
					</div>
				</Card>
			</div>

			{/* Personal Information Edit Dialog */}
			{/* <EditPersonalDialog
				open={personalDialogOpen}
				onClose={() => setPersonalDialogOpen(false)}
				initialData={{
					profileImage: adminDataList[0]?.profileImage || "",
					name: adminDataList[0]?.name || "",
					email: adminDataList[0]?.email || "",
					phoneNo: adminDataList[0]?.phoneNo || "",
					address: adminDataList[0]?.address || "",
				}}
				adminId={adminId}
				onUpdate={(updatedAdmin) => {
					setData((prev) =>
						prev
							? {
									...prev,
									admins: [
										{
											...prev.admins[0],
											...updatedAdmin,
										},
									],
							  }
							: null
					);
					if (updatedAdmin) {
						localStorage.setItem("adminData", JSON.stringify(updatedAdmin));
						console.log("✅ Updated Admin Data:", updatedAdmin);
					}

					return updatedAdmin;
				}}
			/> */}

			{/* Company Information Edit Dialog */}
			{/* <EditCompanyDialog
				open={companyDialogOpen}
				onClose={() => setCompanyDialogOpen(false)}
				initialData={{
					name: companyInfo?.name || "",
					address: companyInfo?.address || "",
					url: companyInfo?.url || "",
					branch: companyInfo?.branch || "",
					phone: companyInfo?.phone || "",
					email: companyInfo?.email || "",
				}}
				onUpdated={(updatedData) => {
					setData((prev) =>
						prev
							? {
									...prev,
									companyInfo: {
										...prev.companyInfo,
										...updatedData,
									},
							  }
							: null
					);
					if (updatedData) {
						localStorage.setItem("adminData", JSON.stringify(updatedData));
						console.log("✅ Updated Admin Data:", updatedData);
					}

					return updatedData;
				}}
			/> */}
		</div>
	);
}
