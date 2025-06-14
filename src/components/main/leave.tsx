"use client";
import React, { ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
	getTotalLeavesByCompany,
	getUsersByCompany,
	getCompanyData,
} from "utils/api";
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
} from "@/components/ui/utilitycomponents/breadcrumb";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";
import StatsGrid from "../../../app/common/statCards";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Table as TableIcon, Search, RefreshCw } from "lucide-react";
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "./table";
import { Input } from "./input";
import LeaveRequestCard from "./leave-request";
import { Badge } from "./badge";
import { User } from "next-auth";
import { Button } from "./button";

interface LeaveRequest {
	applyDate: ReactNode;
	type: string;
	count: number;
	appliedDate: string;
	userId: string;
	name: string;
	role: string;
	status: "Approved" | "Rejected" | "Pending";
	profileImage?: string;
	leaveId?: string;
	employeeId?: string;
	date?: string;
	startDate?: string;
	endDate?: string;
	leaveReason?: string;
	totalDays?: number | string;
}

interface LeaveApiResponse {
	leaveRecords: LeaveRequest[];
	totalLeaves: number;
}

export function Leave() {
	const [totalEmployees, setTotalEmployees] = useState<number | null>(null);
	const [newEmployees, setNewEmployees] = useState<number | null>(null);
	const [totalLeaves, setTotalLeaves] = useState<number | null>(null);
	const [leaveRecords, setLeaveRecords] = useState<LeaveRequest[]>([]);
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [showModal, setShowModal] = useState(false);
	const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
	const [searchTerm, setSearchTerm] = useState<string>("");
	const [companyData, setCompanyData] = useState<any[]>([]);

	const pathname = usePathname();

	useEffect(() => {
		const user = getUserFromCookie();
		if (user) {
			setCompanyId(user.companyId);
			setUserId(user.id);
		}
	}, []);

	const validCompanyId = companyId as string;

	useEffect(() => {
		if (!validCompanyId) {
			console.warn("⚠️ No companyId found in Cookie, skipping API call.");
			return;
		}

		const fetchLeaveStats = async () => {
			setIsLoading(true);
			setError(null);
			try {
				// Fetch leave data
				const leaveData: LeaveApiResponse = await getTotalLeavesByCompany(
					validCompanyId
				);
				setLeaveRecords(leaveData.leaveRecords || []);
				setTotalLeaves(leaveData.totalLeaves || 0);

				// Fetch users
				const users = await getUsersByCompany(validCompanyId);
				setTotalEmployees(users?.length || 0);
				setNewEmployees(users || []);

				// Calculate new employees (joined in the last 30 days)
				const today = new Date();
				const thirtyDaysAgo = new Date();
				thirtyDaysAgo.setDate(today.getDate() - 30);
				const newEmployeesCount = users?.filter(
					(user: User & { createdAt: string }) =>
						new Date(user.createdAt) >= thirtyDaysAgo
				).length;
				setNewEmployees(newEmployeesCount || 0);

				// Fetch daily attendance
				const formattedDate = today.toISOString().split("T")[0]; // YYYY-MM-DD format
				const attendanceData = await getCompanyData(
					validCompanyId,
					formattedDate
				);
				setCompanyData(attendanceData || []);
			} catch (error) {
				console.error("❌ Error fetching data:", error);
				setError("Failed to load data. Please try again.");
			} finally {
				setIsLoading(false);
			}
		};

		fetchLeaveStats();
	}, [validCompanyId]);

	const handleBadgeClick = (leave: LeaveRequest) => {
		setSelectedLeave(leave);
		setShowModal(true);
	};

	// Filter leave records based on search term
	const filteredLeaveRecords = leaveRecords.filter((leave) =>
		[leave.name, leave.role]
			.filter(Boolean)
			.some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()))
	);

	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 5;

	const totalPages = Math.ceil(filteredLeaveRecords.length / itemsPerPage);
	const paginatedRecords = filteredLeaveRecords.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage
	);

	const handlePrevious = (event: React.MouseEvent<HTMLButtonElement>): void => {
		event.preventDefault();
		if (currentPage > 1) {
			setCurrentPage((prevPage) => prevPage - 1);
		}
	};

	const handleNext = (event: React.MouseEvent<HTMLButtonElement>): void => {
		event.preventDefault();
		if (currentPage < totalPages) {
			setCurrentPage((prevPage) => prevPage + 1);
		}
	};
	return (
		<div className="relative space-y-6">
			<div className="flex items-center justify-between mb-4">
				<h1 className="text-2xl font-bold text-indigo-600">Leave Management</h1>
				<button
					onClick={() => window.location.reload()}
					className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 rounded-lg hover:text-indigo-700 transition">
					<RefreshCw className="w-5 h-5 cursor cursor-pointer" />
				</button>
			</div>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbItem>
						<span className="mx-2">/</span>
						<BreadcrumbLink href="/leave" className="text-indigo-600">
							Leave
						</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* Stats Cards */}
			<StatsGrid
				totalEmployees={totalEmployees}
				totalLeaves={totalLeaves}
				newEmployees={newEmployees}
				loading={false}
			/>

			{/* Search Bar */}
			<div
				className={`relative w-full transition-all duration-300 ${
					pathname === "/leave"
						? "w-full"
						: pathname !== "/dashboard"
						? "lg:w-[600px] xl:w-[900px]"
						: "lg:w-[450px] xl:w-[800px]"
				}`}>
				<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
				<Input
					placeholder="Search by Name, Role..."
					className="pl-9 bg-white w-full transition-all duration-300"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
				/>
			</div>

			{/* Leave Requests Table */}
			<div className="bg-white rounded-lg shadow-sm overflow-hidden">
				{isLoading ? (
					<div className="text-center py-4">Loading leave requests...</div>
				) : error ? (
					<div className="text-center py-4 text-red-500">{error}</div>
				) : (
					<Table className="w-full">
						<TableHeader>
							<TableRow className="bg-gray-100">
								<TableHead className="text-center w-[100px]">Profile</TableHead>
								<TableHead className="text-center w-[140px]">User ID</TableHead>
								<TableHead className="text-center w-[200px]">Name</TableHead>
								<TableHead className="text-center w-[160px]">Role</TableHead>
								<TableHead className="text-center w-[180px]">
									Date of Request
								</TableHead>
								<TableHead className="text-center w-[160px]">Status</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{paginatedRecords.length > 0 ? (
								paginatedRecords.map((leave, index) => {
									const profileUrl = leave.profileImage
										? leave.profileImage.startsWith("http")
											? leave.profileImage
											: `${
													process.env.NEXT_PUBLIC_IMAGE_BASE_URL ||
													"https://default-url.com"
											  }/${leave.profileImage}`
										: null;

									return (
										<TableRow key={index}>
											<TableCell className="text-center">
												<Avatar className="ml-6 flex items-center justify-center w-8 h-8">
													{profileUrl ? (
														<AvatarImage
															src={profileUrl}
															alt={leave.name}
															className="w-8 h-8 rounded-full"
														/>
													) : (
														<AvatarFallback className="flex items-center justify-center w-8 h-8 bg-gray-200 rounded-full">
															{leave.name?.charAt(0).toUpperCase()}
														</AvatarFallback>
													)}
												</Avatar>
											</TableCell>
											<TableCell className="text-center">
												{leave.userId}
											</TableCell>
											<TableCell className="text-center">
												{leave.name}
											</TableCell>
											<TableCell className="text-center">
												{leave.role}
											</TableCell>
											<TableCell className="text-center">
												{leave.applyDate}
											</TableCell>
											<TableCell className="text-center">
												<button
													onClick={() => handleBadgeClick(leave)}
													className="focus:outline-none cursor-pointer">
													{leave.status === "Approved" ? (
														<Badge
															variant="outline"
															className="bg-green-100 text-green-800 px-4 border-green-200 hover:bg-green-100">
															Approved
														</Badge>
													) : leave.status === "Rejected" ? (
														<Badge variant="destructive">Rejected</Badge>
													) : leave.status === "Pending" ? (
														<Badge
															variant="outline"
															className="bg-blue-100 text-blue-800 hover:bg-blue-200">
															Requested
														</Badge>
													) : null}
												</button>
											</TableCell>
										</TableRow>
									);
								})
							) : (
								<TableRow>
									<TableCell
										colSpan={6}
										className="text-center py-4 text-gray-500">
										No leave requests found.
									</TableCell>
								</TableRow>
							)}
						</TableBody>
						<tfoot>
							<tr>
								<td colSpan={10}>
									<div className="w-full flex justify-between items-center gap-6 py-4 px-6">
										<Button
											onClick={handlePrevious}
											disabled={currentPage === 1}
											variant="outline"
											className="min-w-[100px] cursor cursor-pointer">
											Previous
										</Button>
										<span className="text-gray-700 font-medium">
											Page {currentPage} of {totalPages}
										</span>
										<Button
											onClick={handleNext}
											disabled={currentPage === totalPages}
											variant="outline"
											className="min-w-[100px] cursor cursor-pointer">
											Next
										</Button>
									</div>
								</td>
							</tr>
						</tfoot>
					</Table>
				)}
			</div>

			{/* Leave Request Modal */}
			{showModal && selectedLeave && (
				<LeaveRequestCard
					leave={{
						userId: selectedLeave.userId || "",
						leaveId: selectedLeave.leaveId || "",
						employeeId: selectedLeave.employeeId || "",
						date: selectedLeave.date || "",
						type: selectedLeave.type || "",
						startDate: selectedLeave.startDate || "",
						endDate: selectedLeave.endDate || "",
						leaveReason: selectedLeave.leaveReason || "",
						applyDate: selectedLeave.applyDate
							? String(selectedLeave.applyDate)
							: "",
						reason: selectedLeave.leaveReason || "",
						status: selectedLeave.status || "Unknown",
						totalDays: selectedLeave.totalDays || 0,
					}}
					employee={{
						userId: selectedLeave.userId || "",
						name: selectedLeave.name || "",
						role: selectedLeave.role || "",
						profileImage: selectedLeave.profileImage || "",
					}}
					onClose={() => {
						setSelectedLeave(null);
						setShowModal(false);
					}}
				/>
			)}
		</div>
	);
}

function StatCard({
	icon,
	title,
	value,
	image,
	bgColor,
}: {
	icon: React.ReactNode;
	title: string;
	value: string;
	image: string;
	bgColor: string;
}) {
	return (
		<div className={`${bgColor} p-6 rounded-lg shadow-sm`}>
			<div className="flex items-center justify-between mb-4">
				<div className="h-10 w-10 rounded-md flex items-center justify-center">
					{icon}
				</div>
			</div>
			<h3 className="text-gray-600 text-sm mb-1">{title}</h3>
			<div className="flex items-center justify-between">
				<div className="text-3xl font-bold">{value}</div>
				<img src={image} alt="trend" className="h-10 w-10" />
			</div>
		</div>
	);
}

function LeaveIcon(props: React.SVGProps<SVGSVGElement>) {
	return (
		<svg
			{...props}
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round">
			<rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
			<line x1="16" x2="16" y1="2" y2="6" />
			<line x1="8" x2="8" y1="2" y2="6" />
			<line x1="3" x2="21" y1="10" y2="10" />
		</svg>
	);
}
