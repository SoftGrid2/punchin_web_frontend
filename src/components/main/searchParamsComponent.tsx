// success/components/AnimatedCheckmark.tsx
"use client";

import { useEffect, useRef } from "react";

export const AnimatedCheckmark = () => {
	const checkmarkRef = useRef<SVGSVGElement>(null);

	useEffect(() => {
		if (checkmarkRef.current) {
			// Reset animation
			checkmarkRef.current.style.strokeDashoffset = "100";
			checkmarkRef.current.getBoundingClientRect(); // Trigger reflow
			checkmarkRef.current.style.strokeDashoffset = "0";
		}
	}, []);

	return (
		<svg
			ref={checkmarkRef}
			className="w-16 h-16 mx-auto text-blue-500"
			viewBox="0 0 52 52"
			style={{
				strokeDasharray: 100,
				strokeDashoffset: 0,
				transition: "stroke-dashoffset 0.5s ease-in-out",
			}}>
			<circle
				className="stroke-current"
				cx="26"
				cy="26"
				r="25"
				fill="none"
				strokeWidth="2"
			/>
			<path
				className="stroke-current"
				fill="none"
				strokeWidth="4"
				strokeLinecap="round"
				d="M14.1 27.2l7.1 7.2 16.7-16.8"
			/>
		</svg>
	);
};
