"use client";
import { useEffect, useState } from "react";

function Time() {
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
		<div className="text-right">
			<div className="text-2xl font-semibold">{formattedTime}</div>
			<div className="text-sm text-muted-foreground">{formattedDate}</div>
		</div>
	);
}

export default Time;
