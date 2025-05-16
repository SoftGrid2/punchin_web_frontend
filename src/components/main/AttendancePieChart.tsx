import { PieChart } from "@mui/x-charts/PieChart";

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
	const used = fullDay + earlyLeave + lateIn + absent + onTime + inactiveUsers;

	// Fallback when no meaningful data
	const showFallback = used === 0;

	const pieData = showFallback
		? [{ label: "No Data", value: 100, color: "#e5e7eb" }] // Gray fallback
		: [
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
			startAngle: -90,
			endAngle: 270,
			cx: 150,
			cy: 150,
		},
	];

	return (
		<div className="relative flex items-center justify-center w-full -mt-20 h-[300px] sm:h-[400px]">
			<PieChart series={series} width={300} height={300} />
			{showFallback && (
				<div className="absolute text-gray-500 font-medium text-sm">
					No Data Available
				</div>
			)}
		</div>
	);
}

export default AttendancePieChart;
