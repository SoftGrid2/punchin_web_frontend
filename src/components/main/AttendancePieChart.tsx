import { PieChart } from "@mui/x-charts/PieChart";
import { useState } from "react";

interface AttendancePieChartProps {
	fullDay: number;
	earlyLeave: number;
	lateIn: number;
	absent: number;
	onTime: number;
	inactiveUsers: number;
}

function AttendancePieChart({
	fullDay,
	earlyLeave,
	lateIn,
	absent,
	onTime,
	inactiveUsers,
}: AttendancePieChartProps) {
	const total = fullDay + earlyLeave + lateIn + absent + onTime + inactiveUsers;

	// Data for the pie chart
	const pieData = [
		{ label: "Full Day", value: fullDay, color: "#4f46e5" },
		{ label: "Early Leave", value: earlyLeave, color: "#6b7280" },
		{ label: "Late In", value: lateIn, color: "#fb923c" },
		{ label: "Absent", value: absent, color: "#ef4444" },
		{ label: "On Time", value: onTime, color: "#10b981" },
		{ label: "Inactive Users", value: inactiveUsers, color: "#D8B4FE" },
	];

	const series = [
		{
			data: pieData.map((item) => ({
				value: item.value,

				color: item.color,
			})),
			innerRadius: 0,
			outerRadius: 100,
			paddingAngle: 5,
			cornerRadius: 5,
			startAngle: -45,
			endAngle: 225,
			cx: 150,
			cy: 150,
		},
	];

	return (
		<div className="relative flex items-center justify-center w-full -mt-20 h-[300px] sm:h-[400px]">
			<PieChart
				series={series}
				sx={{
					width: "100%", // 100% width for the container
					height: "100%", // 100% height for the container
				}}
			/>
			{/* Tooltip */}
		</div>
	);
}

export default AttendancePieChart;
