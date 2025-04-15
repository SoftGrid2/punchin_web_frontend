import { motion } from "framer-motion";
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
	const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

	// Function to get percentage
	const getPercentage = (count: number) =>
		total > 0 ? (count / total) * 100 : 0;

	const segments = [
		{ label: "Full Day", value: fullDay, color: "#4f46e5" },
		{ label: "Early Leave", value: earlyLeave, color: "#6b7280" },
		{ label: "Late In", value: lateIn, color: "#fb923c" },
		{ label: "Absent", value: absent, color: "#ef4444" },
		{ label: "On Time", value: onTime, color: "#10b981" },
		{ label: "Inactive Users", value: inactiveUsers, color: "#D8B4FE" },
	];

	// Start offset at 25 (to fill clockwise)
	let cumulativeOffset = 25;

	return (
		<div className="relative flex items-center justify-center">
			<svg width="80%" height="80%" viewBox="0 0 42 42">
				{/* Background Circle */}
				<circle
					cx="21"
					cy="21"
					r="15.91549430918954"
					fill="transparent"
					stroke="#e9ecef"
					strokeWidth="5"
				/>

				{/* Pie Segments */}
				{segments.map((segment, index) => {
					const percentage = getPercentage(segment.value);
					if (percentage === 0) return null; // Skip empty values

					const strokeDasharray = `${percentage} ${100 - percentage}`;
					const strokeDashoffset = cumulativeOffset;
					cumulativeOffset -= percentage;

					return (
						<motion.circle
							key={index}
							cx="21"
							cy="21"
							r="15.91549430918954"
							fill="transparent"
							stroke={segment.color}
							strokeWidth="5"
							strokeDasharray={strokeDasharray}
							initial={{ strokeDashoffset: 100 }} // Start empty
							animate={{ strokeDashoffset: strokeDashoffset }} // Animate fill
							transition={{
								duration: 4, // Smooth animation
								delay: index * 0.8, // Staggered effect
								ease: "easeInOut",
							}}
							onMouseEnter={() =>
								setHoveredSegment(`${segment.label}: ${segment.value}`)
							}
							onMouseLeave={() => setHoveredSegment(null)}
						/>
					);
				})}
			</svg>

			{/* Tooltip */}
			{hoveredSegment && (
				<div className="absolute right-0 top-0 transform -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded-md shadow-md">
					{hoveredSegment}
				</div>
			)}
		</div>
	);
}

export default AttendancePieChart;
