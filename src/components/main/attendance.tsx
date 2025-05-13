"use client";
import React from "react";
import { useState, useEffect } from "react";
import { ChevronDown, Search, UserPlus, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "./avatar";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";
import {
	getUsersByCompany,
	getTotalLeavesByCompany,
	getCompanyData,
	getUserActivityStats,
	getCompanyLeaveRequests,
	getCompanyRequests,
} from "utils/api";
import jsPDF from "jspdf";
import * as XLSX from "xlsx";
import { useSearchParams } from "next/navigation";
import EmployeeTable from "../../../app/common/employeeTable";
import { Employee } from "utils/extras/types/types";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./select";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "./table";
import { DrawerDemo } from "./drawerD";
import DateTimeCard from "./date";
import { DatePickerDemo } from "./date-picker";
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbSeparator,
	BreadcrumbPage,
} from "@/components/ui/utilitycomponents/breadcrumb";
import StatsGrid from "../../../app/common/statCards";
import Image from "next/image";

export function Attendance() {
	const [totalEmployees, setTotalEmployees] = useState<number | null>(null);
	const [newEmployees, setNewEmployees] = useState<number | null>(null);
	const [totalLeaves, setTotalLeaves] = useState<number | null>(null);
	const [companyData, setCompanyData] = useState<any[]>([]);
	const [inactiveUsers, setInactiveUsers] = useState<number | null>(null);
	const [activeUsers, setActiveUsers] = useState<number | null>(null);
	const [companyRequests, setCompanyRequests] = useState<any[]>([]);
	const [departments, setDepartments] = useState<string[]>([]);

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

	const handleExport = async (format: string) => {
		if (!validCompanyId) {
			console.warn("⚠️ No companyId found in URL, skipping export.");
			return;
		}

		try {
			// ✅ Fetch Data
			const users = (await getUsersByCompany(validCompanyId)) || []; // Ensure users is an array
			const leaveData = (await getTotalLeavesByCompany(validCompanyId)) || {
				leaveRecords: [],
			};
			const userStats = (await getUserActivityStats(validCompanyId)) || {
				attendanceStats: {},
			};

			// ✅ Debugging: Log responses
			console.log("Fetched Users:", users);
			console.log("Fetched Leaves:", leaveData);
			console.log("Fetched User Stats:", userStats);

			// ✅ Combine Data Safely
			const exportData = users.map(
				(user: {
					name: any;
					email: any;
					department: any;
					id: string | number;
				}) => ({
					Name: user.name || "N/A",
					Email: user.email || "N/A",
					Department: user.department || "N/A",
					Leaves:
						leaveData.leaveRecords.find(
							(leave: { userId: string | number }) => leave.userId === user.id
						)?.totalLeaves || 0,
					Status: userStats.attendanceStats?.[user.id]?.status || "N/A", // ✅ Prevent undefined errors
				})
			);

			// ✅ Export Based on Selected Format
			if (format === "csv") {
				exportToCSV(exportData);
			} else if (format === "pdf") {
				exportToPDF(exportData);
			} else if (format === "excel") {
				exportToExcel(exportData);
			}
		} catch (error) {
			console.error("❌ Error exporting data:", error);
		}
	};

	// 🔹 Export as CSV
	const exportToCSV = (data: any[]) => {
		const csvContent =
			"data:text/csv;charset=utf-8," +
			[
				"Name,Email,Department,Leaves,Status",
				...data.map((d) => Object.values(d).join(",")),
			].join("\n");

		const encodedUri = encodeURI(csvContent);
		const link = document.createElement("a");
		link.setAttribute("href", encodedUri);
		link.setAttribute("download", "company_data.csv");
		document.body.appendChild(link);
		link.click();
	};

	// 🔹 Export as PDF
	const exportToPDF = (data: any[]) => {
		const doc = new jsPDF();
		doc.text("Company Data", 10, 10);
		data.forEach((d, i) => {
			doc.text(
				`${i + 1}. ${d.Name} - ${d.Email} - ${d.Department} - ${d.Leaves} - ${
					d.Status
				}`,
				10,
				20 + i * 10
			);
		});
		doc.save("company_data.pdf");
	};

	// 🔹 Export as Excel
	const exportToExcel = (data: any) => {
		const ws = XLSX.utils.json_to_sheet(data);
		const wb = XLSX.utils.book_new();
		XLSX.utils.book_append_sheet(wb, ws, "CompanyData");
		const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
		const dataBlob = new Blob([excelBuffer], {
			type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		});
		saveAs(dataBlob, "company_data.xlsx");
	};

	interface LeaveRecord {
		name: string;
		date?: string;
		status?: string;
	}

	const [leaveRecords, setLeaveRecords] = useState<LeaveRecord[]>([]);

	// Define dailyAttendance as an empty array initially
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [userId, setUserId] = useState<string | null>(null);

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

		const fetchStatsAndAttendance = async () => {
			try {
				// ✅ Fetch Total Employees
				const users = await getUsersByCompany(validCompanyId);
				setTotalEmployees(users?.length || 0);
				setEmployees(users || []);
				const uniqueDepartments = [
					...new Set(
						users
							.map((user: { department: any }) => user.department)
							.filter(Boolean)
					),
				];
				setDepartments(uniqueDepartments as string[]);
				// ✅ Fetch Total Leaves
				const leaveData = await getTotalLeavesByCompany(validCompanyId);
				setLeaveRecords(leaveData?.leaveRecords || []); // Set leave records here
				setTotalLeaves(leaveData?.totalLeaves || 0);

				// ✅ Fetch Active vs Inactive Users
				const userStats = await getUserActivityStats(validCompanyId);
				console.log("📌 API Response:", userStats); // Debugging

				if (userStats) {
					setActiveUsers(userStats.activeUsers || 0);
					setInactiveUsers(userStats.inactiveUsers || 0);
					setAttendanceStats(userStats.attendanceStats || {}); // Ensure it's an object
				}

				// ✅ Calculate New Employees (Joined in the Last 30 Days)
				const today = new Date();
				const thirtyDaysAgo = new Date();
				thirtyDaysAgo.setDate(today.getDate() - 30);

				const newEmployeesCount = users?.filter(
					(user: { createdAt: string | number | Date }) =>
						new Date(user.createdAt) >= thirtyDaysAgo
				).length;
				setNewEmployees(newEmployeesCount || 0);

				// ✅ Fetch Daily Attendance
				const formattedDate = today.toISOString().split("T")[0]; // YYYY-MM-DD format
				const attendanceData = await getCompanyData(
					validCompanyId,
					formattedDate
				);
				setCompanyData(attendanceData || []);

				// Fetch Total Requests
				const companyRequests = await getCompanyRequests(validCompanyId);
				console.log("📌 API Response:", companyRequests);
				setCompanyRequests(companyRequests.requests || []);

				//✅ Fetch Leave Requests for the Company
				const leaveRequests = await getCompanyLeaveRequests(validCompanyId);
				setLeaveRequests(leaveRequests.requests || []);
			} catch (error) {
				console.error("Error fetching stats & daily attendance:", error);
			}
		};

		fetchStatsAndAttendance();
	}, [validCompanyId]);
	return (
		<div className=" space-y-6 ">
			<h1 className="text-2xl font-bold text-indigo-600">
				Employee Attendance
			</h1>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/dashboard">Home</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbItem>
						<li className="breadcrumb-separator">/</li>
						<BreadcrumbLink href="/attendance" className="text-indigo-600">
							Attendance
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

			{/* Employee Table */}
			<EmployeeTable
				employees={employees}
				departments={departments}
				companyId={companyId || ""}
				showNotification={false}
				selectedEmployee={undefined}
			/>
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
				<Image src={image} alt="trend" className="h-10 w-10" />
			</div>
		</div>
	);
}

export default StatCard;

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

function cn(...classes: (string | boolean | undefined)[]) {
	return classes.filter(Boolean).join(" ");
}
function saveAs(dataBlob: Blob, arg1: string) {
	throw new Error("Function not implemented.");
}
