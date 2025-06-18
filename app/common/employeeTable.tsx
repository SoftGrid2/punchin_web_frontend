import { useState, useEffect } from "react";
import {
	Table,
	TableHeader,
	TableRow,
	TableHead,
	TableBody,
	TableCell,
} from "../../src/components/main/table";
import { Avatar, AvatarFallback } from "@/components/main/avatar";
import { Badge } from "@/components/main/badge";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "../../src/components/main/input";
import { Search, Bell } from "lucide-react";
import { Employee } from "../../utils/extras/types/types";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from "@/components/main/select";
import NotificationDialog from "@/components/main/notificationDialog";
import { DrawerDemo } from "../../src/components/main/drawerD";
import EmployeeTableSkeleton from "@/components/ui/skeleton/EmployeeTableSkeleton";
import { getEmployeeById } from "utils/api";
import PopoverModal from "app/popoverModel";
import attendance from "@/components/main/attendance";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

interface EmployeeTableProps {
	employees: Employee[];
	departments: string[];
	companyId: string;
	showNotification?: boolean;
	loading?: boolean; // Optional loading prop
	selectedEmployee: any;
}

const EmployeeTable = ({
	employees,
	departments,
	companyId,
	showNotification = false,
	loading = false,
}: EmployeeTableProps) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedDepartment, setSelectedDepartment] = useState("all");
	const [isNotificationOpen, setNotificationOpen] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
		null
	);
	const [isPopoverOpen, setIsPopoverOpen] = useState(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [modalOpen, setModalOpen] = useState(false); // Added state for modalOpen

	const [isLoading, setIsLoading] = useState(true); // Internal loading state
	const recordsPerPage = 5;
	const searchParams = useSearchParams();
	const userId = searchParams.get("id");
	const [attendance, setAttendance] = useState<{
		daily: Array<{
			userId: string;
			checkIn?: string;
			checkOut?: string;
			status?: string;
			totalHours?: string;
		}>;
		monthly: Record<string, any>;
		yearly: Array<any>;
	}>({
		daily: [],
		monthly: {},
		yearly: [],
	});

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(true);
				if (userId) {
					const response = await getEmployeeById(userId);

					setSelectedEmployee(response.employee);
					setAttendance(response.attendance); // ✅ set attendance separately
				} else {
					console.error("User ID is null");
				}
			} catch (error) {
				console.error("Error fetching employees:", error);
			} finally {
				setIsLoading(false);
			}
		};

		if (companyId) {
			fetchData();
		}
		triggerRefresh();
	}, [userId]);

	const handleRowClick = (e: React.MouseEvent, employee: any) => {
		e.preventDefault();
		setSelectedEmployee(employee);
		setIsPopoverOpen(true);
	};

	// Filtering employees based on search term
	const filteredEmployees = employees.filter((record) =>
		record.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	// Total pages calculation
	const totalPages = Math.ceil(filteredEmployees.length / recordsPerPage);
	const paginatedData = filteredEmployees.slice(
		(currentPage - 1) * recordsPerPage,
		currentPage * recordsPerPage
	);

	// Handle page change
	const handlePageChange = (newPage: number) => {
		if (newPage >= 1 && newPage <= totalPages) {
			setCurrentPage(newPage);
		}
	};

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

	const pathname = usePathname();
	const hidePopoverRoutes = ["/employee", "/leave"];
	const shouldHidePopover = hidePopoverRoutes.includes(pathname);

	function setIsDrawerOpen(arg0: boolean): void {
		throw new Error("Function not implemented.");
	}

	return (
		<div>
			{loading || !employees || employees.length === 0 ? (
				<EmployeeTableSkeleton />
			) : (
				<div className="space-y-4">
					<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 w-full">
						{/* Search Input */}
						<div
							className={`relative w-full transition-all duration-300 ${
								pathname !== "/dashboard"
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

						{/* Right Side Controls */}
						<div className="flex flex-wrap lg:flex-nowrap gap-2 items-center w-full lg:w-auto">
							{/* Department Select */}
							<Select onValueChange={(value) => setSelectedDepartment(value)}>
								<SelectTrigger
									className={`w-full sm:w-[180px] bg-white cursor-pointer ${
										pathname !== "/dashboard" ? "" : ""
									}`}>
									{" "}
									<SelectValue placeholder="All Department" />
								</SelectTrigger>
								<SelectContent className="bg-white w-46 ">
									<SelectItem value="all cursor cursor-pointer">
										All Department
									</SelectItem>
									{departments.map((dept) => (
										<SelectItem
											key={dept}
											value={dept.toLowerCase()}
											className="cursor cursor-pointer">
											{dept}
										</SelectItem>
									))}
								</SelectContent>
							</Select>

							{/* Add Button or Drawer */}
							<DrawerDemo
								onClose={function (): void {
									setIsDrawerOpen(false);
								}}
							/>

							{/* Send Notification Button */}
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

							{/* Notification Dialog */}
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
									<TableHead className="text-center w-[160px]">Role</TableHead>
									<TableHead className="text-center w-[140px]">
										Status
									</TableHead>
									<TableHead className="text-center w-[160px]">
										Check In
									</TableHead>
									<TableHead className="text-center w-[160px]">
										Check Out
									</TableHead>

									<TableHead className="text-center w-[140px]">
										Total Hours
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{paginatedData.length > 0 ? (
									paginatedData.map((record, index) => {
										const dailyAttendance = record.dailyAttendance;

										const profileUrl = record.profileImage
											? record.profileImage.startsWith("http")
												? record.profileImage
												: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${record.profileImage}`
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
																unoptimized
															/>
														) : (
															<AvatarFallback>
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
														? record.address.length > 50
															? record.address.slice(0, 50) + "..."
															: record.address
														: "--"}
												</TableCell>

												<TableCell className="text-center">
													{record.role}
												</TableCell>
												<TableCell className="text-center">
													{dailyAttendance?.status ? (
														<span
															className={`px-2 py-1 text-xs font-semibold uppercase tracking-wide rounded
        ${
					dailyAttendance.status === "Full Day" ||
					dailyAttendance.status === "On Time"
						? "bg-green-100 text-green-700"
						: dailyAttendance.status === "Absent"
						? "bg-red-100 text-red-700"
						: dailyAttendance.status === "Late In"
						? "bg-amber-100 text-amber-700"
						: dailyAttendance.status === "Early Leave"
						? "bg-yellow-100 text-yellow-700"
						: " text-gray-700"
				}
      `}>
															{dailyAttendance.status}
														</span>
													) : (
														<span className="block px-2 py-1 text-xs text-gray-500 font-medium">
															Not Active
														</span>
													)}
												</TableCell>

												<TableCell className="text-center">
													{dailyAttendance?.checkIn ? (
														<span className="block px-2 py-1 text-sm text-green-700 font-medium bg-green-50">
															{new Date(
																dailyAttendance.checkIn
															).toLocaleTimeString([], {
																hour: "2-digit",
																minute: "2-digit",
															})}
														</span>
													) : (
														<span className="block px-2 py-1 text-xs text-gray-400 italic">
															Not Checked In
														</span>
													)}
												</TableCell>

												<TableCell className="text-center">
													{dailyAttendance?.checkOut ? (
														<span className="block px-2 py-1 text-sm text-blue-700 font-medium bg-blue-50">
															{new Date(
																dailyAttendance.checkOut
															).toLocaleTimeString([], {
																hour: "2-digit",
																minute: "2-digit",
															})}
														</span>
													) : (
														<span className="block px-2 py-1 text-sm text-gray-700 italic">
															--
														</span>
													)}
												</TableCell>

												<TableCell className="text-center">
													{dailyAttendance?.totalHours ? (
														<span className="block px-2 py-1 text-sm text-indigo-800  font-medium">
															{dailyAttendance.totalHours}
														</span>
													) : (
														<span className="block px-2 py-1 text-sm text-gray-700 italic">
															--
														</span>
													)}
												</TableCell>
											</TableRow>
										);
									})
								) : (
									<TableRow>
										<TableCell
											colSpan={10}
											className="text-center py-4 text-gray-500">
											No employees found.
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
						{!shouldHidePopover && isPopoverOpen && selectedEmployee && (
							<div className="fixed inset-0 bg-black/5 bg-opacity-50 flex items-center justify-center z-10">
								<div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto relative">
									<button
										className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
										onClick={() => setIsPopoverOpen(false)}>
										✕
									</button>

									<PopoverModal
										employeeId={selectedEmployee.id}
										isOpen={isPopoverOpen}
										onClose={() => setIsPopoverOpen(false)}
										selectedEmployee={selectedEmployee}
										attendanceData={attendance}
									/>
								</div>
							</div>
						)}
					</div>
				</div>
			)}
		</div>
	);
};

export default EmployeeTable;
