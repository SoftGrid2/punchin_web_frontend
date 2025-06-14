"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { ReactNode, useState } from "react";
import { approveLeaveRequest, rejectLeaveRequest } from "../../../utils/api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";
interface Leave {
	totalDays: ReactNode;
	status: ReactNode;
	userId: ReactNode;
	leaveId: string;
	leaveReason: ReactNode;
	employeeId: string;
	date: string;
	type: string;
	startDate: string;
	endDate: string;
	reason: string;
	applyDate: string;
}

interface Employee {
	userId: ReactNode;
	profileImage?: string;
	name: string;
	role: string;
}

export default function LeaveRequestCard({
	leave,
	employee,
	onClose,
}: {
	leave: Leave;
	employee: Employee;
	onClose: () => void;
}) {
	const [loading, setLoading] = useState(false);
	const [isActionDone, setIsActionDone] = useState(false);

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	const handleApprove = async () => {
		if (leave.status === "Approved" || leave.status === "Rejected") return;

		setLoading(true);
		try {
			await approveLeaveRequest(leave.leaveId);

			// ✅ Show toast to admin right after success
			toast.success(`Leave approved successfully!  ${leave.leaveId} `, {
				position: "top-right",
				style: {
					background: "#ffffff",
					color: "#000000",
				},
			});

			onClose();
			setIsActionDone(true);
		} catch (error) {
			toast.error("❌ Failed to approve leave.", {
				position: "top-right",
			});
			console.error("Leave approval error:", error);
		} finally {
			setLoading(false);
		}
		triggerRefresh();
	};

	const handleReject = async () => {
		if (leave.status === "Approved" || leave.status === "Rejected") return;

		setLoading(true);
		try {
			await rejectLeaveRequest(leave.leaveId);
			toast.error(`Leave rejected successfully! ${leave.leaveId}`, {
				position: "top-right",
				style: {
					background: "#ffffff",
					color: "#dc2626",
				},
			});
			onClose();
			setIsActionDone(true);
		} catch (error) {
			toast.error("❌ Failed to reject leave", {
				position: "top-right",
			});
		} finally {
			setLoading(false);
		}
		triggerRefresh();
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
			<div className="w-full max-w-md rounded-lg overflow-hidden shadow-lg bg-white">
				{/* Header */}
				<div className="bg-indigo-600 p-4 text-white flex justify-between items-center">
					<h2 className="text-xl font-semibold">Leave Request</h2>
					<button
						className="text-white hover:text-gray-300 cursor-pointer"
						onClick={onClose}>
						<X size={24} />
					</button>
				</div>

				{/* Profile Section */}
				<div className="p-4 flex items-start gap-4">
					<div className="relative w-20 h-20 rounded-full overflow-hidden border border-gray-200 shadow">
						<Image
							src={employee?.profileImage || "/p.jpg"}
							alt="Profile picture"
							fill
							className="object-cover"
						/>
					</div>

					<div className="flex-1">
						<h3 className="text-lg font-semibold text-gray-800">
							{employee?.name}
						</h3>
						<p className="text-sm text-gray-600">ID: {employee?.userId}</p>
						<p className="text-sm text-gray-600">Role: {employee?.role}</p>
					</div>
					<div className="text-sm text-gray-600 mt-1">
						{new Date().toLocaleDateString("en-US", {
							weekday: "short",
							year: "numeric",
							month: "short",
							day: "numeric",
						})}
					</div>
				</div>

				{/* Date Information */}
				<div className="px-4 pb-4 grid grid-cols-3 gap-4">
					<div>
						<p className="text-gray-800 font-medium mb-1">Apply Date</p>
						<p className="text-gray-600">{leave.applyDate}</p>
					</div>
					<div>
						<p className="text-gray-800 font-medium mb-1">Start Date</p>
						<p className="text-gray-600">{leave.startDate}</p>
					</div>
					<div>
						<p className="text-gray-800 font-medium mb-1">End Date</p>
						<p className="text-gray-600">{leave.endDate}</p>
					</div>
				</div>

				{/* Reason */}
				<div className="px-4 pb-4 flex items-start gap-40">
					<div>
						<p className="text-gray-800 font-medium mb-1">Reason</p>
						<p className="text-gray-600">{leave.reason || "N/A"}</p>
					</div>
					<div>
						<p className="text-gray-800 font-medium mb-1">Total Days</p>
						<p className="text-gray-600">{leave.totalDays ?? "0"}</p>
					</div>
				</div>
				<div className="px-4 pb-4">
					<p className="text-gray-800 font-medium mb-2">Status</p>
					<span>
						{leave.status === "Approved" ? (
							<span className="bg-green-100 text-green-800 hover:bg-green-200 px-4 py-2 rounded-full text-sm">
								{leave.status}
							</span>
						) : leave.status === "Rejected" ? (
							<span className="bg-red-100 text-red-800 hover:bg-red-200 px-4 py-2 rounded-full text-sm">
								{leave.status}
							</span>
						) : (
							<span className="bg-blue-100 text-blue-800 hover:bg-blue-200 px-4 py-2 rounded-full text-sm">
								{leave.status}
							</span>
						)}
					</span>
				</div>

				{/* Buttons */}
				<div className="px-4 pb-6 flex gap-4 ">
					{leave.status === "Rejected" ? (
						<>
							<button
								disabled
								className="flex-1 py-2 border border-red-300 rounded-md text-red-500 bg-red-100 cursor-not-allowed">
								Already Rejected
							</button>
							<button
								disabled
								className="flex-1 py-2  bg-gray-200 text-gray-500 rounded-md cursor-not-allowed">
								Approve
							</button>
						</>
					) : leave.status === "Approved" ? (
						<>
							<button
								disabled
								className="flex-1  py-2 border border-gray-300 rounded-md text-gray-500 bg-gray-200 cursor-not-allowed">
								Reject
							</button>
							<button
								disabled
								className="flex-1 py-2 bg-green-100 text-green-600 rounded-md cursor-not-allowed">
								Already Approved
							</button>
						</>
					) : (
						<>
							<button
								className="flex-1 py-2 cursor cursor-pointer border border-gray-300 rounded-md text-gray-800 font-medium hover:bg-gray-50 transition-colors"
								onClick={handleReject}
								disabled={loading}>
								Reject
							</button>
							<button
								className="flex-1 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition-colors cursor cursor-pointer"
								onClick={handleApprove}
								disabled={loading}>
								{loading ? "Processing..." : "Approve"}
							</button>
						</>
					)}
				</div>
			</div>
		</div>
	);
}
