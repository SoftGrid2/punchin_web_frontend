"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
	getUsersByCompany,
	getCompanyData,
	updateUser,
	deleteUser,
	getTotalLeavesByCompany,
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
import {
	Table as TableIcon,
	Search,
	Bell,
	Edit,
	Trash,
	RefreshCw,
} from "lucide-react";
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "./table";
import { Input } from "./input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./select";
import { Button } from "./button";
import NotificationDialog from "./notificationDialog";
import PopoverModal from "app/popoverModel";
import Image from "next/image";
import { Badge } from "./badge";
import { EditUserPopover } from "./edituserPopover";
import { toast } from "react-toastify";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

interface User {
	email: any;
	id: string;
	department: string;
	createdAt: string;
	name: string;
	role: string;
	profileImage?: string;
	address?: string;
	status?: string;
}

interface AttendanceRecord {
	userId: string;
	status: string;
	checkIn?: string;
	checkOut?: string;
	totalHours?: string;
}

interface CompanyData {
	daily?: AttendanceRecord[];
}

interface LeaveRecord {
	appliedDateRange: string;
	totalDays: string;
	leaveReason: string;
	name: string;
	date?: string;
	status?: string;
}

export function Employee() {
	const [totalEmployees, setTotalEmployees] = useState<number | null>(null);
	const [totalLeaves, setTotalLeaves] = useState<number | null>(null);
	const [newEmployees, setNewEmployees] = useState<number | null>(null);
	const [employees, setEmployees] = useState<User[]>([]);
	const [departments, setDepartments] = useState<string[]>([]);
	const [companyData, setCompanyData] = useState<CompanyData>({ daily: [] });
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [searchTerm, setSearchTerm] = useState<string>("");
	const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [isNotificationOpen, setNotificationOpen] = useState(false);
	const [showNotification, setShowNotification] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);
	const [isPopoverOpen, setIsPopoverOpen] = useState(false);
	const [selectedEmployee, setSelectedEmployee] = useState<User | null>(null);
	const [shouldHidePopover, setShouldHidePopover] = useState(false);
	const [isEditPopoverOpen, setIsEditPopoverOpen] = useState(false);
	const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
	const [leaveRecords, setLeaveRecords] = useState<LeaveRecord[]>([]);

	const itemsPerPage = 5;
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

		const fetchEmployeeStats = async () => {
			setIsLoading(true);
			setError(null);
			try {
				// Fetch users
				const users = await getUsersByCompany(validCompanyId);
				setTotalEmployees(users?.length || 0);
				setEmployees(users || []);

				const leaveData = await getTotalLeavesByCompany(validCompanyId);
				setLeaveRecords(leaveData?.leaveRecords || []);
				setTotalLeaves(leaveData?.totalLeaves || 0);

				// Calculate unique departments
				const uniqueDepartments = [
					...new Set(
						users.map((user: User) => user.department).filter(Boolean)
					),
				];
				setDepartments(uniqueDepartments as string[]);

				// Calculate new employees (joined in the last 30 days)
				const today = new Date();
				const thirtyDaysAgo = new Date();
				thirtyDaysAgo.setDate(today.getDate() - 30);
				const newEmployeesCount = users?.filter(
					(user: User) => new Date(user.createdAt) >= thirtyDaysAgo
				).length;
				setNewEmployees(newEmployeesCount || 0);

				// Fetch daily attendance
				const formattedDate = today.toISOString().split("T")[0]; // YYYY-MM-DD format
				const attendanceData = await getCompanyData(
					validCompanyId,
					formattedDate
				);
				setCompanyData(
					attendanceData && attendanceData.daily
						? attendanceData
						: { daily: [] }
				);
			} catch (error) {
				console.error("❌ Error fetching data:", error);
				setError("Failed to load employee data. Please try again.");
			} finally {
				setIsLoading(false);
			}
		};

		fetchEmployeeStats();
	}, [validCompanyId]);

	// Filter employees based on search term and department
	const filteredEmployees = employees.filter((employee) => {
		const matchesSearch = [employee.name, employee.role]
			.filter(Boolean)
			.some((field) => field.toLowerCase().includes(searchTerm.toLowerCase()));
		const matchesDepartment =
			selectedDepartment === "all" ||
			employee.department.toLowerCase() === selectedDepartment.toLowerCase();
		return matchesSearch && matchesDepartment;
	});

	// Pagination logic
	const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
	const paginatedData = filteredEmployees.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage
	);

	const handlePrevious = () => {
		if (currentPage > 1) setCurrentPage(currentPage - 1);
	};

	const handleNext = () => {
		if (currentPage < totalPages) setCurrentPage(currentPage + 1);
	};

	const handleRowClick = (e: React.MouseEvent, record: User) => {
		if ((e.target as HTMLElement).closest(".action-button")) return;
		setSelectedEmployee(record);
		setIsPopoverOpen(true);
	};

	const handleEdit = (employee: User) => {
		setSelectedEmployee(employee);
		setIsEditPopoverOpen(true);
	};

	const handleDelete = (employee: User) => {
		setDeleteTarget(employee);
	};

	const handleUpdate = (updatedUser: User) => {
		setEmployees((prev) =>
			prev.map((e) => (e.id === updatedUser.id ? { ...e, ...updatedUser } : e))
		);
		setIsEditPopoverOpen(false);
		setSelectedEmployee(null);
	};

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	return (
		<div className="relative space-y-6">
			<div className="flex items-center justify-between mb-4">
				<h1 className="text-2xl font-bold text-indigo-600">
					Employee Management
				</h1>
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
						<BreadcrumbLink href="/employee" className="text-indigo-600">
							Employee
						</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<StatsGrid
				totalEmployees={totalEmployees}
				newEmployees={newEmployees}
				loading={isLoading}
				totalLeaves={totalLeaves}
			/>

			<div className="space-y-4">
				<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 w-full">
					<div
						className={`relative transition-all duration-300 ${
							pathname === "/employee"
								? "w-full"
								: pathname !== "/dashboard"
								? "lg:w-[600px] xl:w-[900px] w-full"
								: "lg:w-[450px] xl:w-[800px] w-full"
						}`}>
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
						<Input
							placeholder="Search by Name, Role..."
							className="pl-9 bg-white w-full transition-all duration-300"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</div>

					<div className="flex flex-wrap lg:flex-nowrap gap-2 items-center w-full lg:w-auto">
						<Select onValueChange={(value) => setSelectedDepartment(value)}>
							<SelectTrigger className="w-full sm:w-[180px] bg-white cursor-pointer">
								<SelectValue placeholder="All Department" />
							</SelectTrigger>
							<SelectContent className="bg-white w-46">
								<SelectItem value="all" className="cursor-pointer">
									All Department
								</SelectItem>
								{departments.map((dept) => (
									<SelectItem
										key={dept}
										value={dept.toLowerCase()}
										className="cursor-pointer">
										{dept}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						{showNotification && (
							<Button
								variant="outline"
								className="flex items-center gap-2 h-10 bg-red-500 border border-gray-300 rounded-md hover:bg-red-600 transition"
								onClick={() => setNotificationOpen(true)}>
								<Bell className="h-5 w-5 text-white" />
								<span className="text-sm font-medium text-white">
									Send Notification
								</span>
							</Button>
						)}

						{companyId && (
							<NotificationDialog
								open={isNotificationOpen}
								onClose={() => setNotificationOpen(false)}
								initialData={{ subjectTitle: "", SubjectBody: "" }}
								companyId={companyId}
							/>
						)}
					</div>
				</div>

				<div className="bg-white rounded-lg shadow-sm overflow-hidden">
					{isLoading ? (
						<div className="text-center py-4">Loading employee data...</div>
					) : error ? (
						<div className="text-center py-4 text-red-500">{error}</div>
					) : (
						<Table className="w-full">
							<TableHeader>
								<TableRow className="bg-gray-100">
									<TableHead className="text-center w-[120px]">
										Profile
									</TableHead>
									<TableHead className="text-center w-[150px]">
										Employee ID
									</TableHead>
									<TableHead className="text-center w-[180px]">
										Employee Name
									</TableHead>
									<TableHead className="text-center w-[220px]">
										Address
									</TableHead>
									<TableHead className="text-center w-[160px]">
										Department
									</TableHead>
									<TableHead className="text-center w-[140px]">
										Status
									</TableHead>
									<TableHead className="text-center w-[140px]">
										Actions
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{paginatedData.length > 0 ? (
									paginatedData.map((record, index) => {
										const dailyAttendance = companyData.daily
											? companyData.daily.find(
													(att) => att.userId === record.id
											  )
											: undefined;
										const profileUrl = record.profileImage
											? record.profileImage.startsWith("http")
												? record.profileImage
														.replace(/\/Uploads\//g, "/uploads/")
														.replace(/\/Uploads/g, "/uploads")
												: `${
														process.env.NEXT_PUBLIC_IMAGE_BASE_URL ||
														"https://punchin.cloud/uploads/profiles"
												  }/${record.profileImage
														.replace(/\/Uploads\//g, "/uploads/")
														.replace(/\/Uploads/g, "/uploads")
														.replace(/^profiles\//, "")}`
											: null;
										return (
											<TableRow
												key={index}
												onClick={(e) => handleRowClick(e, record)}
												className="cursor-pointer hover:bg-gray-100">
												<TableCell className="text-center">
													<Avatar className="ml-10 flex items-center justify-center w-8 h-8 ">
														{profileUrl ? (
															<Image
																src={profileUrl}
																alt={record.name}
																width={24}
																height={24}
																className="rounded-full object-cover w-full h-full"
															/>
														) : (
															<AvatarFallback className="flex items-center justify-center w-8 h-8 bg-gray-200 rounded-full">
																{record.name?.charAt(0).toUpperCase()}
															</AvatarFallback>
														)}
													</Avatar>
												</TableCell>
												<TableCell className="text-center">
													{record.id}
												</TableCell>
												<TableCell className="text-center">
													{record.name}
												</TableCell>
												<TableCell className="text-center truncate max-w-[200px]">
													{record.address
														? record.address.length > 10
															? record.address.slice(0, 10) + "..."
															: record.address
														: "--"}
												</TableCell>
												<TableCell className="text-center">
													{record.department}
												</TableCell>
												<TableCell className="text-center">
													{dailyAttendance?.status === "Absent" ? (
														<Badge
															variant="destructive"
															className="font-normal">
															Absent
														</Badge>
													) : dailyAttendance?.status === "Late In" ? (
														<Badge
															variant="outline"
															className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
															Late In
														</Badge>
													) : dailyAttendance?.status === "Full Day" ||
													  dailyAttendance?.status === "On Time" ? (
														<Badge
															variant="outline"
															className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100">
															{dailyAttendance.status}
														</Badge>
													) : dailyAttendance?.status === "Early Leave" ? (
														<Badge
															variant="outline"
															className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100">
															Early Leave
														</Badge>
													) : (
														"--"
													)}
												</TableCell>
												<TableCell className="text-center">
													<div className="flex justify-center gap-6">
														<button
															onClick={() => handleEdit(record)}
															className="action-button text-blue-600 hover:text-blue-800 cursor cursor-pointer"
															aria-label={`Edit ${record.name}`}>
															<Edit className="h-4 w-4" />
														</button>
														<button
															onClick={() => handleDelete(record)}
															className="action-button text-red-600 hover:text-red-800 cursor cursor-pointer"
															aria-label={`Delete ${record.name}`}>
															<Trash className="h-4 w-4" />
														</button>
													</div>
												</TableCell>
											</TableRow>
										);
									})
								) : (
									<TableRow>
										<TableCell
											colSpan={7}
											className="text-center py-4 text-gray-500">
											No employees found.
										</TableCell>
									</TableRow>
								)}
							</TableBody>
							<tfoot>
								<tr>
									<td colSpan={7}>
										<div className="w-full flex justify-between items-center gap-6 py-4 px-6">
											<Button
												onClick={handlePrevious}
												disabled={currentPage === 1}
												variant="outline"
												className="min-w-[100px] cursor-pointer">
												Previous
											</Button>
											<span className="text-gray-700 font-medium">
												Page {currentPage} of {totalPages}
											</span>
											<Button
												onClick={handleNext}
												disabled={currentPage === totalPages}
												variant="outline"
												className="min-w-[100px] cursor-pointer">
												Next
											</Button>
										</div>
									</td>
								</tr>
							</tfoot>
						</Table>
					)}
					{selectedEmployee && (
						<EditUserPopover
							isOpen={isEditPopoverOpen}
							onClose={() => {
								setIsEditPopoverOpen(false);
								setSelectedEmployee(null);
							}}
							employee={selectedEmployee}
							companyId={validCompanyId}
							onUpdate={handleUpdate}
						/>
					)}
					{deleteTarget && (
						<div className="fixed inset-0 bg-black/70 bg-opacity-50 flex items-center justify-center z-50">
							<div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
								<h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
								<p className="mb-6">
									Are you sure you want to delete{" "}
									<strong>{deleteTarget.name}</strong>?
								</p>
								<div className="flex justify-end gap-3">
									<button
										className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 cursor cursor-pointer"
										onClick={() => setDeleteTarget(null)}>
										Cancel
									</button>
									<button
										className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 cursor cursor-pointer"
										onClick={async () => {
											try {
												await deleteUser(validCompanyId, deleteTarget.id);

												// Refresh employees from server (so Dashboard stats are accurate)
												const updatedUsers = await getUsersByCompany(
													validCompanyId
												);
												setEmployees(updatedUsers || []);

												toast.success("User deleted successfully");
												setDeleteTarget(null);
											} catch (error) {
												console.error("Delete error:", error);
												if (
													error &&
													typeof error === "object" &&
													"message" in error
												) {
													toast.error((error as { message: string }).message);
												} else {
													toast.error("Failed to delete user");
												}
												setDeleteTarget(null);
											}
											triggerRefresh();
										}}>
										Delete
									</button>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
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

function EmployeeIcon(props: React.SVGProps<SVGSVGElement>) {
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
			<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
			<circle cx="9" cy="7" r="4" />
			<path d="M23 21v-2a4 4 0 0 0-3-3.87" />
			<path d="M16 3.13a4 4 0 0 1 0 7.75" />
		</svg>
	);
}
function setLeaveRecord(arg0: any) {
	throw new Error("Function not implemented.");
}
