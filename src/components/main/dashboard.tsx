"use client";
import React, { useMemo } from "react";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import StatsGrid from "../../../app/common/statCards";
import ChartsGrid from "../../../app/common/Charts";
import CompleteProfileModal from "@/components/main/companyProfile";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/utilitycomponents/breadcrumb";
import {
	getUsersByCompany,
	getTotalLeavesByCompany,
	getCompanyData,
	getUserActivityStats,
	getCompanyLeaveRequests,
	getCompanyProfile,
	getDailyAttendanceByCompany,
} from "utils/api";
import { useSearchParams } from "next/navigation";
import EmployeeTable from "../../../app/common/employeeTable";
import { Employee } from "utils/extras/types/types";
import { useRouter } from "next/navigation";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";
import Image from "next/image";
import { RefreshCw } from "lucide-react";

export function EmployeeDashboard() {
	const [totalEmployees, setTotalEmployees] = useState<number | null>(null);
	const [newEmployees, setNewEmployees] = useState<number | null>(null);
	const [totalLeaves, setTotalLeaves] = useState<number | null>(null);
	const [companyData, setCompanyData] = useState<any[]>([]);
	const [inactiveUsers, setInactiveUsers] = useState<number | null>(null);
	const [activeUsers, setActiveUsers] = useState<number | null>(null);
	const [companyRequests, setCompanyRequests] = useState<any[]>([]);
	const [departments, setDepartments] = useState<string[]>([]);
	const [showModal, setShowModal] = useState(false);
	const [employees, setEmployees] = useState<Employee[]>([]);

	interface LeaveRequest {
		type: string;
		count: number;
		appliedDate: string;
	}

	const [LeaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
	const [selectedDepartment, setSelectedDepartment] = useState("all");
	const [attendanceStats, setAttendanceStats] = useState({
		FullDay: 0,
		EarlyLeave: 0,
		LateIn: 0,
		Absent: 0,
		OnTime: 0,
	});
	const router = useRouter();

	// const handleExport = async (format: string) => {
	// 	if (!validCompanyId) {
	// 		console.warn("⚠️ No companyId found in URL, skipping export.");
	// 		return;
	// 	}

	// 	try {
	// 		// ✅ Fetch Data
	// 		const users = (await getUsersByCompany(validCompanyId)) || []; // Ensure users is an array
	// 		const leaveData = (await getTotalLeavesByCompany(validCompanyId)) || {
	// 			leaveRecords: [],
	// 		};
	// 		const userStats = (await getUserActivityStats(validCompanyId)) || {
	// 			attendanceStats: {},
	// 		};

	// 		// ✅ Combine Data Safely
	// 		const exportData = users.map(
	// 			(user: {
	// 				name: any;
	// 				email: any;
	// 				department: any;
	// 				id: string | number;
	// 			}) => ({
	// 				Name: user.name || "N/A",
	// 				Email: user.email || "N/A",
	// 				Department: user.department || "N/A",
	// 				Leaves:
	// 					leaveData.leaveRecords.find(
	// 						(leave: { userId: string | number }) => leave.userId === user.id
	// 					)?.totalLeaves || 0,
	// 				Status: userStats.attendanceStats?.[user.id]?.status || "N/A", // ✅ Prevent undefined errors
	// 			})
	// 		);

	// 		// ✅ Export Based on Selected Format
	// 		// if (format === "csv") {
	// 		// 	exportToCSV(exportData);
	// 		// } else if (format === "pdf") {
	// 		// 	exportToPDF(exportData);
	// 		// } else if (format === "excel") {
	// 		// 	exportToExcel(exportData);
	// 		// }
	// 	} catch (error) {
	// 		console.error("❌ Error exporting data:", error);
	// 	}
	// };

	// // 🔹 Export as CSV
	// const exportToCSV = (data: any[]) => {
	// 	const csvContent =
	// 		"data:text/csv;charset=utf-8," +
	// 		[
	// 			"Name,Email,Department,Leaves,Status",
	// 			...data.map((d) => Object.values(d).join(",")),
	// 		].join("\n");

	// 	const encodedUri = encodeURI(csvContent);
	// 	const link = document.createElement("a");
	// 	link.setAttribute("href", encodedUri);
	// 	link.setAttribute("download", "company_data.csv");
	// 	document.body.appendChild(link);
	// 	link.click();
	// };

	// // 🔹 Export as PDF
	// const exportToPDF = (data: any[]) => {
	// 	const doc = new jsPDF();
	// 	doc.text("Company Data", 10, 10);
	// 	data.forEach((d, i) => {
	// 		doc.text(
	// 			`${i + 1}. ${d.Name} - ${d.Email} - ${d.Department} - ${d.Leaves} - ${
	// 				d.Status
	// 			}`,
	// 			10,
	// 			20 + i * 10
	// 		);
	// 	});
	// 	doc.save("company_data.pdf");
	// };

	// // 🔹 Export as Excel
	// const exportToExcel = (data: any) => {
	// 	const ws = XLSX.utils.json_to_sheet(data);
	// 	const wb = XLSX.utils.book_new();
	// 	XLSX.utils.book_append_sheet(wb, ws, "CompanyData");
	// 	const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
	// 	const dataBlob = new Blob([excelBuffer], {
	// 		type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
	// 	});
	// 	saveAs(dataBlob, "company_data.xlsx");
	// };

	useEffect(() => {
		let timer: NodeJS.Timeout;

		const checkCompanyProfile = async () => {
			try {
				const userCookie = Cookies.get("userInfo");
				if (!userCookie) return;

				const parsedUser = JSON.parse(userCookie);
				const { companyId } = parsedUser;
				if (!companyId) return;

				const response = await getCompanyProfile(companyId);

				if (
					!response.isProfileComplete &&
					!localStorage.getItem("profileModalShown")
				) {
					setShowModal(true);
					localStorage.setItem("profileModalShown", "true");

					timer = setTimeout(() => {
						setShowModal(false);
						localStorage.removeItem("profileModalShown");
					}, 600000); // 10 minutes
				}
			} catch (error) {
				console.error("Error checking company profile completeness", error);
			}
		};

		checkCompanyProfile();

		return () => clearTimeout(timer); // clean up timer
	}, []);

	interface LeaveRecord {
		profileImage: string;
		appliedDateRange: string;
		totalDays: string;
		leaveReason: string;
		name: string;
		date?: string;
		status?: string;
	}

	const [leaveRecords, setLeaveRecords] = useState<LeaveRecord[]>([]);

	// Define dailyAttendance as an empty array initially
	const [isNotificationOpen, setNotificationOpen] = useState(false);
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);
	const [companyName, setCompanyName] = useState<string | null>(null);
	const [companyAttendance, setCompanyAttendance] = useState<any[]>([]);
	const [dailyAttendance, setDailyAttendance] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		const user = getUserFromCookie();
		if (user) {
			setCompanyId(user.companyId);
			setUserId(user.id);
			setCompanyName(user.companyName);
		}
	}, []);

	const validCompanyId = companyId as string;

	//API Calls
	useEffect(() => {
		if (!validCompanyId) {
			console.warn("⚠️ No companyId found in cookie, skipping API call.");
			return;
		}

		const fetchStatsAndAttendance = async () => {
			try {
				const users = await getUsersByCompany(validCompanyId);
				console.log("Users Data:", users);
				setTotalEmployees(users?.length || 0);
				setEmployees(users || []);

				const uniqueDepartments = [
					...new Set(
						users.map((u: { department: any }) => u.department).filter(Boolean)
					),
				];
				setDepartments(uniqueDepartments as string[]);

				const leaveData = await getTotalLeavesByCompany(validCompanyId);
				setLeaveRecords(leaveData?.leaveRecords || []);
				setTotalLeaves(leaveData?.totalLeaves || 0);

				const userStats = await getUserActivityStats(validCompanyId);
				if (userStats) {
					setActiveUsers(userStats.activeUsers || 0);
					setInactiveUsers(userStats.inactiveUsers || 0);
					setAttendanceStats(userStats.attendanceStats || {});
				}

				const today = new Date();
				const thirtyDaysAgo = new Date();
				thirtyDaysAgo.setDate(today.getDate() - 30);

				const newEmployeesCount = users?.filter(
					(user: { createdAt: string | number | Date }) =>
						new Date(user.createdAt) >= thirtyDaysAgo
				).length;
				setNewEmployees(newEmployeesCount || 0);

				const formattedDate = today.toISOString().split("T")[0];
				const attendanceData = await getCompanyData(
					validCompanyId,
					formattedDate
				);
				setCompanyData(attendanceData || []);

				const leaveRequests = await getCompanyLeaveRequests(validCompanyId);
				setLeaveRequests(leaveRequests.requests || []);
			} catch (error) {
				console.error("Error fetching stats & daily attendance:", error);
			}
		};

		fetchStatsAndAttendance();
	}, [validCompanyId]);

	// ✅ Second API: Only Daily Attendance Summary
	useEffect(() => {
		async function fetchDailyAttendance() {
			setIsLoading(true);
			try {
				const data = await getDailyAttendanceByCompany(validCompanyId);
				console.log("Daily Attendance Data:", data);

				if (!data || !Array.isArray(data.attendance)) {
					console.warn("❗ Unexpected attendance data format", data);
					return;
				}

				const filteredAttendance = data.attendance.map((record: any) => ({
					userId: record.userId,
					status: record.status,
					checkIn: record.checkIn,
					checkOut: record.checkOut,
					totalHours: record.totalHours,
				}));

				setDailyAttendance(filteredAttendance);
			} catch (error) {
				console.error("❌ Error fetching daily attendance:", error);
			} finally {
				setIsLoading(false);
			}
		}

		if (validCompanyId) {
			fetchDailyAttendance();
		}
	}, [validCompanyId]);

	return (
		<div className=" space-y-6 ">
			<div className="flex items-center justify-between mb-4">
				<h1 className="text-2xl font-bold text-indigo-600">
					Employee Dashboard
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
						<BreadcrumbLink href="/" className="text-indigo-600">
							Home
						</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* statGrid */}
			<StatsGrid
				totalEmployees={totalEmployees}
				totalLeaves={totalLeaves}
				newEmployees={newEmployees}
				loading={false}
			/>

			{/* Charts and Requests */}
			<ChartsGrid
				attendanceStats={attendanceStats}
				inactiveUsers={inactiveUsers || 0}
				leaveRequests={leaveRecords.map((record) => ({
					name: record.name || "N/A",
					leaveReason: record.leaveReason || "N/A",
					totalDays:
						record.totalDays !== undefined &&
						record.totalDays !== null &&
						!isNaN(Number(record.totalDays))
							? Number(record.totalDays)
							: 0,
					appliedDateRange: record.appliedDateRange || "N/A",
				}))}
				leaveRecords={leaveRecords as any}
			/>

			{/* Employee Table */}
			<EmployeeTable
				employees={employees}
				departments={departments}
				companyId={companyId || ""}
				showNotification={true}
				selectedEmployee={undefined}
			/>
			{showModal && (
				<CompleteProfileModal onClose={() => setShowModal(false)} />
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
	value: React.ReactNode;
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
				<Image src={image} alt="trend" width={50} height={50} />
			</div>
		</div>
	);
}

export default StatCard;

function cn(...classes: (string | boolean | undefined)[]) {
	return classes.filter(Boolean).join(" ");
	function setActiveUsers(arg0: any) {
		throw new Error("Function not implemented.");
	}

	function setInactiveUsers(arg0: any) {
		throw new Error("Function not implemented.");
	}
}

function setDailyStatus(arg0: any) {
	throw new Error("Function not implemented.");
}
function saveAs(dataBlob: Blob, arg1: string) {
	throw new Error("Function not implemented.");
}
