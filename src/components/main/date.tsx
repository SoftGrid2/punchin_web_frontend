"use client";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/utilitycomponents/skeleton"; // Adjust import path based on your shadcn/ui setup

// Main DateTimeCard component
function DateTimeCard() {
	const [currentTime, setCurrentTime] = useState(new Date());

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentTime(new Date());
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	// Format Date
	const formattedDate = new Intl.DateTimeFormat("en-US", {
		weekday: "short",
		month: "short",
		day: "2-digit",
		year: "numeric",
	}).format(currentTime);

	// Format Time
	const formattedTime = currentTime
		.toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: true,
		})
		.replace(/\sAM|\sPM/g, (match) => match.toUpperCase());

	return (
		<div className="bg-amber-50 p-6 rounded-lg shadow-sm flex flex-col items-center justify-center h-44">
			<div className="text-3xl font-bold" suppressHydrationWarning>
				{formattedTime}
			</div>
			{/* <div className="text-gray-500" suppressHydrationWarning>
                {formattedDate}
            </div> */}
		</div>
	);
}

// Skeleton version of DateTimeCard
function DateTimeCardSkeleton() {
	return (
		<div className="bg-amber-50 p-6 rounded-lg shadow-sm flex flex-col items-center justify-center h-44 animate-pulse">
			<Skeleton className="h-9 w-32 mb-2" />{" "}
			{/* Time Skeleton - matches text-3xl */}
			{/* <Skeleton className="h-4 w-24" /> Date Skeleton - matches smaller text */}
		</div>
	);
}

export default DateTimeCard;
export { DateTimeCardSkeleton }; // Export both components
