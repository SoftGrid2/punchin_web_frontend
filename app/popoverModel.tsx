"use client";

import React, { useEffect, useState } from "react";
import { User, MapPin, Phone, Mail, Briefcase, Clock, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/main/avatar";
import { getEmployeeById } from "../utils/api";
import LocationTrackerWithPopup from "@/components/main/Locationtracker";
import { usePathname } from "next/navigation";
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from "recharts";

import type { Employee } from "../utils/extras/types/types";
import Image from "next/image";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

interface Props {
	employeeId: string;
	selectedEmployee: any;
	isOpen: boolean;
	onClose: () => void;
	attendanceData?: any;
}

const PopoverModal: React.FC<Props> = ({
	employeeId,
	isOpen,
	onClose,
	selectedEmployee,
	attendanceData,
}) => {
	const [employee, setEmployee] = useState<Employee | null>(null);
	const [attendance, setAttendance] = useState<any>(null);
	const [location, setLocation] = useState<any>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const pathname = usePathname();

	const formatTime = (time: { toString: () => string }) => {
		if (!time) return "N/A";
		const str = time.toString().padStart(4, "0");
		const hours = parseInt(str.slice(0, 2), 10);
		const minutes = parseInt(str.slice(2), 10);
		const date = new Date();
		date.setHours(hours);
		date.setMinutes(minutes);
		return date.toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	useEffect(() => {
		if (!employeeId || !isOpen) return;

		const fetchEmployee = async () => {
			try {
				setLoading(true);
				const { employee, attendance, location } = await getEmployeeById(
					employeeId
				);
				setEmployee(employee);
				setAttendance(attendance);
				setLocation(location);
			} catch (err: any) {
				setError(err.message || "Something went wrong.");
			} finally {
				setLoading(false);
			}
		};

		fetchEmployee();
		triggerRefresh();
	}, [employeeId, isOpen]);

	if (!isOpen) return null;
	if (loading) return <div className="p-6">Loading employee details...</div>;
	if (error) return <div className="p-6 text-red-500">{error}</div>;
	if (!employee) return null;

	const allLabels = ["Present", "Absent", "HalfDay", "Late"]; // You can extend this list

	const buildChartData = (data: {
		statusSummary: { [x: string]: any };
		approvedLeaves: any;
	}) => {
		const statusData = allLabels.map((label) => ({
			name: label,
			count: data.statusSummary?.[label] || 0,
		}));

		statusData.push({
			name: "Approved Leaves",
			count: data.approvedLeaves || 0,
		});

		return statusData;
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-6 overflow-y-auto">
			{/* Modal Content Container */}
			<div className="w-full max-h-[90vh]  max-w-6xl mx-auto bg-white bg-opacity-80 backdrop-blur-xl p-6 relative rounded-xl shadow-xl overflow-x-hidden overflow-y-auto">
				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition">
					<X className="w-6 h-6 cursor cursor-pointer" />
				</button>

				{/* Employee Profile */}
				<div className="p-4 mt-6 flex items-center border-b">
					<div className="mr-6 ml-6">
						<Avatar className="w-16 h-16">
							{employee.profileImage ? (
								<Image
									src={employee.profileImage}
									alt={employee.name}
									width={64}
									height={64}
									className="w-full h-full object-cover rounded-full"
								/>
							) : (
								<AvatarFallback>
									{employee.name?.charAt(0).toUpperCase() || "E"}
								</AvatarFallback>
							)}
						</Avatar>
					</div>

					<div className="flex flex-row justify-center w-full">
						<div className="flex flex-col justify-center w-full">
							<h2 className="text-2xl font-semibold text-gray-800">
								{employee.name}
							</h2>
							<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
								<p className="text-gray-600 text-sm">
									Employee ID: {employee.id}
								</p>
							</div>
						</div>

						{pathname === "/attendance" && (
							<LocationTrackerWithPopup userId={employeeId} />
						)}
					</div>
				</div>

				{/* Basic Information */}
				<div className="mx-6 my-4 p-6 border rounded-lg">
					<h3 className="text-xl font-semibold text-gray-700 mb-6">
						Basic Information
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{/* Left */}
						<div className="space-y-6">
							<div>
								<div className="flex items-center mb-2">
									<User className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Name</span>
								</div>
								<p className="text-gray-800 ml-7">{employee.name}</p>
							</div>
							<div>
								<div className="flex items-center mb-2">
									<MapPin className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Address</span>
								</div>
								<p className="text-gray-800 ml-7">{employee.address}</p>
							</div>
							<div>
								<div className="flex items-center mb-2">
									<Briefcase className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Role</span>
								</div>
								<p className="text-gray-800 ml-7">{employee.role}</p>
							</div>
						</div>

						{/* Right */}
						<div className="space-y-6">
							<div>
								<div className="flex items-center mb-2">
									<Phone className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Phone Number</span>
								</div>
								<p className="text-gray-800 ml-7">{employee.phoneNo}</p>
							</div>
							<div>
								<div className="flex items-center mb-2">
									<Mail className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Email Address</span>
								</div>
								<p className="text-gray-800 ml-7">{employee.email}</p>
							</div>
							<div>
								<div className="flex items-center mb-2">
									<Clock className="w-5 h-5 mr-2 text-gray-600" />
									<span className="text-gray-600">Working Hours</span>
								</div>
								<div className="flex items-center ml-7 gap-x-2">
									<p className="text-gray-800">
										{formatTime(employee.startTime ?? "")}
									</p>
									<span className="text-gray-600">-</span>
									<p className="text-gray-800">
										{formatTime(employee.endTime ?? "")}
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Attendance Charts */}
				{attendance && (
					<div className="mx-6 my-6 space-y-10">
						{(["daily", "monthly", "yearly"] as const).map((type) => {
							const data = attendance[type];
							const title =
								type.charAt(0).toUpperCase() +
								type.slice(1) +
								" Attendance Summary";

							const colors: Record<"daily" | "monthly" | "yearly", string> = {
								daily: "#43a047",
								monthly: "#1976d2",
								yearly: "#f57c00",
							};

							return (
								data && (
									<div key={type} className="p-6 border rounded-lg">
										<h3 className="text-xl font-semibold text-gray-700 mb-4">
											{title}
										</h3>
										<div className="w-full h-[300px]">
											<ResponsiveContainer width="100%" height="100%">
												<BarChart
													data={buildChartData(data)}
													margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
													<Legend
														wrapperStyle={{
															position: "absolute",
															top: -20,
															left: 300,
														}}
													/>
													<XAxis
														dataKey="name"
														angle={-30}
														textAnchor="end"
														interval={0}
														height={60}
														tick={{ fontSize: 10 }}
													/>
													<YAxis domain={[0, "auto"]} />
													<Tooltip />
													<Bar
														dataKey="count"
														fill={colors[type]}
														barSize={40}
														radius={[4, 4, 0, 0]}
													/>
												</BarChart>
											</ResponsiveContainer>
										</div>
									</div>
								)
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
};

export default PopoverModal;
