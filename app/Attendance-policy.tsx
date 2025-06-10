"use client";

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
} from "@/components/ui/utilitycomponents/breadcrumb";
import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import {
	createAttendancePolicy,
	updateAttendancePolicy,
	fetchAttendancePolicy,
} from "utils/api";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

export default function AttendancePolicyForm() {
	const [form, setForm] = useState({
		fullDayHours: "",
		halfDayHours: "",
		lateThreshold: "",
		earlyLeaveThreshold: "",
	});
	const [message, setMessage] = useState("");
	const [error, setError] = useState("");
	const [policyExists, setPolicyExists] = useState(false);

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	// Fetch existing policy on mount
	useEffect(() => {
		async function loadPolicy() {
			try {
				const data = await fetchAttendancePolicy();
				if (data) {
					setForm({
						fullDayHours: data.fullDayHours.toString(),
						halfDayHours: data.halfDayHours.toString(),
						lateThreshold: data.lateThreshold.toString(),
						earlyLeaveThreshold: data.earlyLeaveThreshold.toString(),
					});
					setPolicyExists(true);
				} else {
					setPolicyExists(false);
				}
			} catch (err) {
				// Could handle fetch errors here if needed
				setPolicyExists(false);
			}
		}
		loadPolicy();
		triggerRefresh();
	}, []);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (type: "create" | "update") => {
		setMessage("");
		setError("");

		try {
			const numericData = {
				fullDayHours: Number(form.fullDayHours),
				halfDayHours: Number(form.halfDayHours),
				lateThreshold: Number(form.lateThreshold),
				earlyLeaveThreshold: Number(form.earlyLeaveThreshold),
			};

			const response =
				type === "update"
					? await updateAttendancePolicy(numericData)
					: await createAttendancePolicy(numericData);

			setMessage(response.message);
			setPolicyExists(true); // After create, policy now exists
		} catch (err: any) {
			setError(err.message || "Something went wrong");
		}
		triggerRefresh();
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between mb-4">
				<h1 className="text-2xl font-bold text-indigo-600">Policy Setting</h1>
				<button
					onClick={() => window.location.reload()}
					className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 rounded-lg hover:text-indigo-700 transition">
					<RefreshCw className="w-5 h-5 cursor cursor-pointer" />
				</button>
			</div>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href="/dashboard" className="text-indigo-600">
							Home
						</BreadcrumbLink>
						<span className="mx-2 text-gray-400">/</span>
						<BreadcrumbLink href="/policy" className="text-indigo-600">
							Policy
						</BreadcrumbLink>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className="mx-auto p-6 bg-white rounded shadow">
				<h2 className="text-2xl font-bold mb-4">Manage Attendance Policy</h2>

				<form onSubmit={(e) => e.preventDefault()} className="space-y-4">
					{/* Full Day Hours */}
					<div>
						<label
							htmlFor="fullDayHours"
							className="block text-gray-700 capitalize mb-1">
							Full Day Hours
						</label>
						<input
							type="number"
							id="fullDayHours"
							name="fullDayHours"
							value={form.fullDayHours}
							onChange={handleChange}
							required
							className="w-full px-3 py-2 border rounded focus:border-indigo-600"
							style={{
								MozAppearance: "textfield",
								WebkitAppearance: "none",
								margin: 0,
							}}
						/>
					</div>

					{/* Half Day Hours */}
					<div>
						<label
							htmlFor="halfDayHours"
							className="block text-gray-700 capitalize mb-1">
							Half Day Hours
						</label>
						<input
							type="number"
							id="halfDayHours"
							name="halfDayHours"
							value={form.halfDayHours}
							onChange={handleChange}
							required
							className="w-full px-3 py-2 border rounded focus:border-indigo-600"
							style={{
								MozAppearance: "textfield",
								WebkitAppearance: "none",
								margin: 0,
							}}
						/>
					</div>

					{/* Late Threshold */}
					<div>
						<label
							htmlFor="lateThreshold"
							className="block text-gray-700 capitalize mb-1">
							Late Allowance
						</label>
						<input
							type="number"
							id="lateThreshold"
							name="lateThreshold"
							value={form.lateThreshold}
							onChange={handleChange}
							required
							className="w-full px-3 py-2 border rounded focus:border-indigo-600"
							style={{
								MozAppearance: "textfield",
								WebkitAppearance: "none",
								margin: 0,
							}}
						/>
					</div>

					{/* Early Leave Threshold */}
					<div>
						<label
							htmlFor="earlyLeaveThreshold"
							className="block text-gray-700 capitalize mb-1">
							Early Leave Allowance
						</label>
						<input
							type="number"
							id="earlyLeaveThreshold"
							name="earlyLeaveThreshold"
							value={form.earlyLeaveThreshold}
							onChange={handleChange}
							required
							className="w-full px-3 py-2 border rounded focus:border-indigo-600"
							style={{
								MozAppearance: "textfield",
								WebkitAppearance: "none",
								margin: 0,
							}}
						/>
					</div>

					{/* Buttons */}
					<div className="flex space-x-4 mt-4">
						<button
							type="button"
							onClick={() => handleSubmit("create")}
							disabled={policyExists}
							className={`py-2 px-4 rounded text-white ${
								policyExists
									? "bg-gray-200 cursor-not-allowed"
									: "bg-indigo-600 hover:bg-indigo-700 cursor-pointer"
							}`}>
							Submit
						</button>

						<button
							type="button"
							onClick={() => handleSubmit("update")}
							disabled={!policyExists}
							className={`py-2 px-4 rounded ${
								!policyExists
									? "bg-gray-200 text-black cursor-not-allowed"
									: "bg-white text-black border hover:bg-indigo-600 hover:text-white cursor-pointer"
							}`}>
							Update
						</button>
					</div>
				</form>

				{message && <p className="text-green-600 mt-4">{message}</p>}
				{error && <p className="text-red-600 mt-4">{error}</p>}
			</div>
		</div>
	);
}
