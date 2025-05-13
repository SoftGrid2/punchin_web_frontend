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
	// Simulate loading (replace with actual data fetching logic)
	useEffect(() => {
		const fetchData = async () => {
			try {
				setIsLoading(true); // Show loader
				if (userId) {
					const response = await getEmployeeById(userId);
					setSelectedEmployee(response.employee); // update state with response
				} else {
					console.error("User ID is null");
				}
			} catch (error) {
				console.error("Error fetching employees:", error);
			} finally {
				setIsLoading(false); // hide loader
			}
		};

		if (companyId) {
			fetchData();
		}
	}, [companyId, userId]);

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
	const hidePopoverRoutes = ["/employee", "/attendance", "/leave"];
	const shouldHidePopover = hidePopoverRoutes.includes(pathname);

	return (
		<div>
			{loading || !employees || employees.length === 0 ? (
				<EmployeeTableSkeleton />
			) : (
				<div className="space-y-4">
					<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 w-full">
						{/* Search Input */}
						<div className="relative w-full lg:w-[450px] xl:w-[800px]">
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
								<SelectTrigger className="w-full sm:w-[180px] bg-white">
									<SelectValue placeholder="All Department" />
								</SelectTrigger>
								<SelectContent className="bg-white w-46">
									<SelectItem value="all">All Department</SelectItem>
									{departments.map((dept) => (
										<SelectItem key={dept} value={dept.toLowerCase()}>
											{dept}
										</SelectItem>
									))}
								</SelectContent>
							</Select>

							{/* Add Button or Drawer */}
							<DrawerDemo />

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
								</TableRow>
							</TableHeader>
							<TableBody>
								{paginatedData.length > 0 ? (
									paginatedData.map((record, index) => (
										<TableRow
											key={index}
											onClick={(e) => handleRowClick(e, record)}
											className="cursor-pointer hover:bg-gray-100">
											<TableCell className="text-center">
												<Avatar className="ml-10">
													{record.profileImage ? (
														<Image
															src={record.profileImage}
															alt={record.name}
															width={20}
															height={20}
														/>
													) : (
														<AvatarFallback>
															{record.name?.charAt(0).toUpperCase()}
														</AvatarFallback>
													)}
												</Avatar>
											</TableCell>

											<TableCell className="text-center">{record.id}</TableCell>
											<TableCell className="text-center">
												{record.name}
											</TableCell>
											<TableCell className="text-center truncate max-w-[200px]">
												{record.address}
											</TableCell>
											<TableCell className="text-center">
												{record.role}
											</TableCell>
											<TableCell className="text-center">
												{record.status === "Absent" ? (
													<Badge variant="destructive" className="font-normal">
														Absent
													</Badge>
												) : record.status === "Late In" ? (
													<Badge
														variant="outline"
														className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100">
														Late In
													</Badge>
												) : (
													<Badge
														variant="outline"
														className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100">
														Present
													</Badge>
												)}
											</TableCell>
										</TableRow>
									))
								) : (
									<TableRow>
										<TableCell
											colSpan={6}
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
												className="min-w-[100px]">
												Previous
											</Button>
											<span className="text-gray-700 font-medium">
												Page {currentPage} of {totalPages}
											</span>
											<Button
												onClick={handleNext}
												disabled={currentPage === totalPages}
												variant="outline"
												className="min-w-[100px]">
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
