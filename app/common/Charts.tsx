import { SetStateAction, useEffect, useState } from "react";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/main/card";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Badge } from "@/components/main/badge";
import { Avatar, AvatarFallback } from "@/components/main/avatar";
import { ChevronDown } from "lucide-react";
import AttendancePieChart from "../../src/components/main/AttendancePieChart";
import ChartsGridSkeleton from "@/components/ui/skeleton/ChartsGridSkeleton";
import LeaveRequestCard from "@/components/main/leave-request";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/utilitycomponents/dialog";

interface ChartsGridProps {
	attendanceStats: {
		FullDay: number;
		EarlyLeave: number;
		LateIn: number;
		Absent: number;
		OnTime: number;
	};
	inactiveUsers: number;
	companyRequests: {
		leaveReason: string;
		totalDays: number;
		appliedDateRange: string;
	}[];
	leaveRecords: {
		name: string;
		date: string;
		status: string;
	}[];
}

const ChartsGrid: React.FC<ChartsGridProps> = ({
	attendanceStats,
	inactiveUsers,
	companyRequests,
	leaveRecords,
}) => {
	const [isLoading, setIsLoading] = useState(true);

	// Simulate loading for 2 seconds (replace with actual data fetching logic)
	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 2000);
		return () => clearTimeout(timer);
	}, []);

	interface Leave {
		userId?: string;
		userid?: string;
		leaveId?: string;
		id?: string; // Add this property
		applyDate?: string;
		role?: string;
		_id?: string;
		employeeId?: string;
		type?: string;
		startDate?: string;
		endDate?: string;
		leaveReason?: string;

		name: string;
		date: string;
		status: string;
	}

	const [showAllLeaveRequests, setShowAllLeaveRequests] = useState(false);

	const handleToggleViewAll = () => {
		setShowAllLeaveRequests((prev) => !prev);
	};

	const [selectedLeave, setSelectedLeave] = useState<Leave | null>(null);

	const [showModal, setShowModal] = useState(false);

	const handleLeaveClick = (leave: Leave) => {
		setSelectedLeave(leave);
		setShowModal(true);
	};

	const handleCloseModal = () => {
		setShowModal(false);
		setSelectedLeave(null);
	};

	return (
		<div>
			{isLoading ? (
				<ChartsGridSkeleton />
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{/* Attendance Pie Chart */}
					<Card className="flex-1">
						<CardHeader className="flex justify-between">
							<CardTitle className="text-lg">Today's Attendance</CardTitle>
						</CardHeader>
						<CardContent className="flex justify-center items-center">
							<div className="relative flex items-center justify-center -ml-14">
								{/* Pie Chart */}
								<AttendancePieChart
									fullDay={attendanceStats?.FullDay ?? 0}
									earlyLeave={attendanceStats?.EarlyLeave ?? 0}
									lateIn={attendanceStats?.LateIn ?? 0}
									absent={attendanceStats?.Absent ?? 0}
									onTime={attendanceStats?.OnTime ?? 0}
									inactiveUsers={inactiveUsers ?? 0}
								/>

								{/* White Circle Overlay */}
								<div className="absolute flex items-center justify-center h-12 w-12 rounded-full bg-white shadow-lg"></div>
							</div>
						</CardContent>

						{/* Legend */}
						<CardFooter className="flex justify-end -mt-24">
							<div className="text-xs flex flex-col items-end space-y-2">
								{[
									{
										label: "Full Day",
										value: attendanceStats?.FullDay || 0,
										color: "bg-indigo-600",
									},
									{
										label: "Early Leave",
										value: attendanceStats?.EarlyLeave || 0,
										color: "bg-gray-500",
									},
									{
										label: "Late In",
										value: attendanceStats?.LateIn || 0,
										color: "bg-orange-400",
									},
									{
										label: "Absent",
										value: attendanceStats?.Absent || 0,
										color: "bg-red-600",
									},
									{
										label: "On Time",
										value: attendanceStats?.OnTime || 0,
										color: "bg-green-600",
									},
									{
										label: "Inactive",
										value: inactiveUsers || 0,
										color: "bg-purple-100",
									},
								].map((item, index) => (
									<div key={index} className="flex items-center gap-1">
										<div className={`h-3 w-3 rounded-full ${item.color}`}></div>
										<span className="text-[10px]">{item.label}</span>
									</div>
								))}
							</div>
						</CardFooter>
					</Card>

					{/* Requests Card */}
					<Card className="flex-1">
						<CardHeader className="pb-2">
							<CardTitle className="text-lg">Requests</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							{companyRequests.length > 0 ? (
								companyRequests
									.slice(0, 5) // 👈 LIMIT TO 5
									.map((item, index) => (
										<div key={index} className="flex items-start gap-3">
											<div
												className={`h-2 w-2 rounded-full text-white flex items-center mt-3 justify-center text-xs ${
													item.leaveReason === "Casual Leave"
														? "bg-indigo-600"
														: item.leaveReason === "Emergency Leave"
														? "bg-orange-400"
														: "bg-gray-500"
												}`}></div>

											<div className="flex-1">
												<div className="flex items-center justify-between">
													<h4 className="text-md">{item.leaveReason}</h4>
													<Badge
														className={`${
															item.leaveReason === "Casual Leave"
																? "bg-indigo-600"
																: item.leaveReason === "Emergency Leave"
																? "bg-orange-400"
																: "bg-gray-500"
														} w-8 h-8 flex items-center rounded-full justify-center text-white text-sm`}>
														{item.totalDays}
													</Badge>
												</div>
												<p className="text-sm -mx-5 text-gray-500">
													{item.appliedDateRange}
												</p>
											</div>
										</div>
									))
							) : (
								<p className="text-gray-500 text-sm">
									No leave requests found.
								</p>
							)}
						</CardContent>
					</Card>

					{/* Leave Applications */}
					<Card className="flex-1 h-full">
						<CardHeader className="pb-2 flex flex-row items-center justify-between">
							<CardTitle className="text-lg">Leave Application</CardTitle>

							{leaveRecords.length > 5 && (
								<Dialog>
									<DialogTrigger asChild>
										<Button variant="link" size="sm" className="text-gray-500">
											View All
										</Button>
									</DialogTrigger>

									<DialogContent className="max-h-[80vh] overflow-y-auto">
										<DialogHeader>
											<DialogTitle>All Leave Applications</DialogTitle>
										</DialogHeader>

										<div className="space-y-4 pr-2">
											{leaveRecords.map((item, index) => (
												<div
													key={index}
													className="flex items-center justify-between"
													onClick={() => handleLeaveClick(item)}>
													<div className="flex items-center gap-3">
														<Avatar>
															<AvatarFallback>
																{item.name.charAt(0)}
															</AvatarFallback>
														</Avatar>
														<div>
															<h4 className="font-medium">{item.name}</h4>
															<p className="text-sm text-gray-500">
																{new Date().toLocaleDateString("en-US", {
																	weekday: "short",
																	year: "numeric",
																	month: "short",
																	day: "numeric",
																})}
															</p>
														</div>
													</div>
													<Badge
														className={`rounded-md ${
															item.status === "Pending"
																? "bg-amber-100 text-amber-800 hover:bg-amber-200"
																: item.status === "Requested"
																? "bg-blue-100 text-blue-800 hover:bg-blue-200"
																: item.status === "Approved"
																? "bg-green-100 text-green-800 hover:bg-green-200"
																: ""
														}`}>
														{item.status || "Unknown"}
													</Badge>
												</div>
											))}
										</div>
									</DialogContent>
								</Dialog>
							)}
						</CardHeader>

						<CardContent className="space-y-3">
							{leaveRecords.length > 0 ? (
								leaveRecords.slice(0, 5).map((item, index) => (
									<div
										key={index}
										className="flex items-center justify-between"
										onClick={() => handleLeaveClick(item)}>
										<div className="flex items-center gap-3">
											<Avatar>
												<AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
											</Avatar>
											<div>
												<h4 className="font-medium">{item.name}</h4>
												<p className="text-sm text-gray-500">
													{new Date().toLocaleDateString("en-US", {
														weekday: "short",
														year: "numeric",
														month: "short",
														day: "numeric",
													})}
												</p>
											</div>
										</div>
										<Badge
											className={`rounded-md ${
												item.status === "Pending"
													? "bg-amber-100 text-amber-800 hover:bg-amber-200"
													: item.status === "Requested"
													? "bg-blue-100 text-blue-800 hover:bg-blue-200"
													: item.status === "Approved"
													? "bg-green-100 text-green-800 hover:bg-green-200"
													: ""
											}`}>
											{item.status || "Unknown"}
										</Badge>
									</div>
								))
							) : (
								<p className="text-center text-gray-500">
									No leave applications found.
								</p>
							)}
						</CardContent>
					</Card>

					{showModal && selectedLeave && (
						<LeaveRequestCard
							leave={{
								userId: selectedLeave.userId || "",
								leaveId: selectedLeave.leaveId || "",
								employeeId: selectedLeave.employeeId || "",
								date: selectedLeave.date,
								type: selectedLeave.type || "",
								startDate: selectedLeave.startDate || "",
								endDate: selectedLeave.endDate || "",
								leaveReason: selectedLeave.type,
								applyDate: selectedLeave.applyDate || "",
								reason: selectedLeave.leaveReason || "",
								status: selectedLeave.status || "Unknown",
							}}
							employee={{
								name: selectedLeave.name,
								role: selectedLeave.role || "",
								profileImage: "",
							}}
							onClose={() => setSelectedLeave(null)}
						/>
					)}
				</div>
			)}
		</div>
	);
};

export default ChartsGrid;
