import { ReactNode, SetStateAction, useEffect, useState } from "react";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/main/card";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Badge } from "@/components/main/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/main/avatar";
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

interface LeaveRecords {
	profileImage?: string;
	name: string;
	date: string;
	status: string;
	leaveId: string;
	userId: string;
	employeeId: string;
	type: string;
	startDate: string;
	endDate: string;
	leaveReason: string;
	applyDate: string;
	role: string;
	totalDays: number;
}

interface ChartsGridProps {
	attendanceStats: {
		FullDay: number;
		EarlyLeave: number;
		LateIn: number;
		Absent: number;
		OnTime: number;
	};
	inactiveUsers: number;
	leaveRequests: {
		name: ReactNode;
		leaveReason: string;
		totalDays: number;
		appliedDateRange: string;
	}[];
	leaveRecords: LeaveRecords[];
}

const ChartsGrid: React.FC<ChartsGridProps> = ({
	attendanceStats,
	inactiveUsers,
	leaveRequests,
	leaveRecords,
}) => {
	const [isLoading, setIsLoading] = useState(true);

	// Simulate loading for 2 seconds (replace with actual data fetching logic)
	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 2000);
		return () => clearTimeout(timer);
	}, []);

	interface Leave {
		profileImage: string;
		totalDays: number;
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
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
					{/* Attendance Pie Chart */}
					<Card className="w-full h-[420px] flex-1">
						<CardHeader className="flex justify-between p-4 sm:p-6">
							<CardTitle className="text-base sm:text-lg">
								Today's Attendance
							</CardTitle>
						</CardHeader>

						<CardContent className="flex justify-center items-center p-4 sm:p-6 pt-0">
							<div className="relative flex items-center justify-center sm:-ml-14 w-full max-w-xs sm:max-w-sm">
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
							</div>
						</CardContent>

						{/* Legend */}
						<CardFooter className="flex justify-center sm:justify-end mt-4 sm:mt-0 p-4 sm:p-6 pt-0">
							<div className="text-xs -mt-36 sm:flex-col items-center sm:items-end gap-2 sm:space-y-2">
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

					{/* Leave Applications */}
					<Card className="w-full flex-1 h-full">
						<CardHeader className="pb-2 px-4 sm:px-6 lg:px-8 flex flex-row items-center justify-between">
							<CardTitle className="text-base sm:text-lg lg:text-xl">
								Leave Application
							</CardTitle>

							{leaveRecords.length > 5 && (
								<Dialog>
									<DialogTrigger asChild>
										<Button
											variant="link"
											size="sm"
											className="text-gray-500 cursor cursor-pointer">
											View All
										</Button>
									</DialogTrigger>

									<DialogContent className="max-h-[100vh] overflow-y-auto">
										<DialogHeader>
											<DialogTitle>All Leave Applications</DialogTitle>
										</DialogHeader>

										<div className="space-y-4 pr-2 cursor cursor-pointer">
											{leaveRecords.map((item, index) => (
												<div
													key={index}
													className="flex items-center justify-between flex-wrap lg:flex-nowrap"
													onClick={() =>
														handleLeaveClick({
															...item,
															profileImage: item.profileImage ?? "",
															totalDays: (item as any).totalDays ?? 0,
														})
													}>
													<div className="flex items-center gap-3">
														<Avatar>
															<img
																src={item.profileImage}
																alt={item.name}
																className="w-full h-full object-cover rounded-full"
																onError={(e) => {
																	// fallback in case image fails
																	e.currentTarget.style.display = "none";
																}}
															/>
														</Avatar>

														<div>
															<h4 className="font-medium text-sm sm:text-base truncate">
																{item.name}
															</h4>
															<p className="text-xs sm:text-sm lg:text-xs text-gray-500">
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
															item.status === "Rejected"
																? "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40"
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

						<CardContent className="space-y-3 px-4 sm:px-6 lg:px-8">
							{leaveRecords.length > 0 ? (
								leaveRecords.slice(0, 5).map((item, index) => (
									<div
										key={index}
										className="flex items-center justify-between flex-wrap lg:flex-nowrap cursor cursor-pointer"
										onClick={() =>
											handleLeaveClick({
												...item,
												profileImage: item.profileImage ?? "",
												totalDays: (item as any).totalDays ?? 0,
											})
										}>
										<div className="flex items-center gap-3">
											<Avatar>
												{item.profileImage ? (
													<AvatarImage
														src={item.profileImage}
														alt={item.name}
													/>
												) : null}
												<AvatarFallback>
													{item.name?.charAt(0).toUpperCase()}
												</AvatarFallback>
											</Avatar>

											<div>
												<h4 className="font-medium text-sm sm:text-base truncate">
													{item.name}
												</h4>
												<p className="text-xs sm:text-sm lg:text-xs text-gray-500">
													{new Date().toLocaleDateString("en-US", {
														weekday: "short",
														year: "numeric",
														month: "short",
														day: "numeric",
													})}
												</p>
											</div>
										</div>
										{item.status === "Approved" && (
											<Badge
												variant="outline"
												className=" bg-green-100 px-4 text-green-800 hover:bg-green-200">
												Approved
											</Badge>
										)}

										{item.status === "Rejected" && (
											<Badge variant="destructive">Rejected</Badge>
										)}

										{item.status === "Pending" && (
											<Badge
												variant="outline"
												className="bg-blue-100 px-3 text-blue-800 hover:bg-blue-200">
												Requested
											</Badge>
										)}

										{!["Approved", "Rejected", "Pending"].includes(
											item.status
										) && (
											<Badge
												variant="secondary"
												className="rounded-md bg-gray-200 text-gray-700">
												Unknown
											</Badge>
										)}
									</div>
								))
							) : (
								<p className="text-center text-gray-500">
									No leave applications found.
								</p>
							)}
						</CardContent>
					</Card>

					{/* Requests Card */}
					<Card className="w-full lg:col-span-2 xl:col-span-1 flex-1 h-full">
						<CardHeader className="pb-2 px-4 sm:px-6 flex flex-row justify-between">
							<CardTitle className="text-base sm:text-lg ">Requests</CardTitle>
							<CardTitle className="text-base sm:text-lg">Days</CardTitle>
						</CardHeader>

						<CardContent className="space-y-4 px-4 sm:px-6">
							{leaveRequests.length > 0 ? (
								leaveRequests.slice(0, 5).map((item, index) => (
									<div
										key={index}
										className="flex items-start gap-3 flex-wrap sm:flex-nowrap">
										{/* <div
											className={`h-2 w-2 rounded-full mt-2 ${
												item.leaveReason === "Casual Leave"
													? "bg-indigo-600"
													: item.leaveReason === "Emergency Leave"
													? "bg-orange-400"
													: "bg-gray-500"
											}`}></div> */}

										{/* Leave Details */}
										<div className="flex-1 min-w-0">
											<div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
												<h4 className="text-sm sm:text-md font-medium truncate">
													{item.leaveReason}-{item.name}
												</h4>
												<Badge
													className={`${
														item.leaveReason === "Casual Leave"
															? "bg-indigo-600"
															: item.leaveReason === "Emergency Leave"
															? "bg-orange-400"
															: "bg-gray-500"
													} w-6 h-6 flex items-center rounded-full justify-center text-white text-xs sm:text-sm`}>
													{item.totalDays ?? "0"}
												</Badge>
											</div>
											<p className="text-xs sm:text-sm text-gray-500 w-72 truncate ">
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
							onClose={() => {
								setSelectedLeave(null);
								setShowModal(false);
							}}
							employee={{
								userId: selectedLeave.userId || "",
								name: selectedLeave.name || "",
								role: selectedLeave.role || "",
								profileImage: selectedLeave.profileImage || "",
							}}
						/>
					)}
				</div>
			)}
		</div>
	);
};

export default ChartsGrid;
