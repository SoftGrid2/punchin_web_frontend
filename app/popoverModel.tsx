"use client";

import React, { useEffect, useState } from "react";
import { User, MapPin, Phone, Mail, Briefcase, Clock, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/main/avatar";
import { getEmployeeById } from "../utils/api";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from "recharts";
import type { Employee } from "../utils/extras/types/types";
import Image from "next/image";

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

	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!employeeId || !isOpen) return;

		const fetchEmployee = async () => {
			try {
				setLoading(true);
				const { employee, attendance } = await getEmployeeById(employeeId);
				setEmployee(employee);
				setAttendance(attendance);
			} catch (err: any) {
				setError(err.message || "Something went wrong.");
			} finally {
				setLoading(false);
			}
		};

		fetchEmployee();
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
		<div className="bg-white min-h-screen relative p-4">
			{/* Close Button */}
			<button
				onClick={onClose}
				className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition">
				<X className="w-6 h-6" />
			</button>

			{/* Employee Profile */}
			<div className="p-2  flex items-center border-b">
				<div className="mr-4">
					<Avatar className="ml-10">
						{employee.profileImage ? (
							<Image
								src={employee.profileImage}
								alt={employee.name}
								className="h-full w-full  object-cover rounded-full"
							/>
						) : (
							<AvatarFallback>
								{employee.name?.charAt(0).toUpperCase() || "E"}
							</AvatarFallback>
						)}
					</Avatar>
				</div>
				<div>
					<h2 className="text-2xl mr-8 font-semibold text-gray-800">
						{employee.name}
					</h2>
					<p className="text-gray-600">Employee ID: {employee.id}</p>
				</div>
			</div>

			{/* Basic Information */}
			<div className="mx-6 my-4 p-6 border rounded-lg">
				<h3 className="text-xl font-semibold text-gray-700 mb-6">
					Basic Information
				</h3>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{/* Left Column */}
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

					{/* Right Column */}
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
							<p className="text-gray-800 ml-7">
								{employee.workingHours || "9am - 5pm"}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Attendance Overview with Line Chart */}
			{attendance && (
				<div className="mx-6 my-6 space-y-10">
					{(
						["daily", "monthly", "yearly"] as ("daily" | "monthly" | "yearly")[]
					).map((type) => {
						const data = attendance[type];
						const title =
							type.charAt(0).toUpperCase() +
							type.slice(1) +
							" Attendance Summary";

						const colors = {
							daily: "#43a047", // green
							monthly: "#1976d2", // blue
							yearly: "#f57c00", // orange
						};

						return (
							data && (
								<div key={type} className="p-6 border rounded-lg">
									<h3 className="text-xl font-semibold text-gray-700 mb-4">
										{title}
									</h3>

									<div className="w-full h-[300px]">
										<ResponsiveContainer width="100%" height="100%">
											<LineChart
												data={[...buildChartData(data)]}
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
													tick={{
														fontSize: 10,
													}}
												/>
												<YAxis domain={[0, "auto"]} />
												<Tooltip />
												<Line
													type="monotone"
													dataKey="count"
													stroke={colors[type]}
												/>
											</LineChart>
										</ResponsiveContainer>
									</div>
								</div>
							)
						);
					})}
				</div>
			)}
		</div>
	);
};

export default PopoverModal;
