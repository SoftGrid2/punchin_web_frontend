import React from "react";
import { motion } from "motion/react";

export const DrawCircleText = () => {
	return (
		<div className="grid place-content-center px-4 sm:px-2 text-yellow-50 relative w-[90%]">
			<h1 className="max-w-4xl text-left lg:text-5xl md:text-4xl sm:text-4xl leading-snug p-4 sm:p-2 relative z-10">
				Track employee{" "}
				<span className="relative font-bold">
					punch-ins
					<svg
						viewBox="0 0 290 73"
						fill="none"
						className="absolute left-0 -right-2 -top-2 bottom-0 translate-y-1 w-full max-w-[1200px] sm:max-w-[500px]">
						<motion.path
							initial={{ pathLength: 0 }}
							whileInView={{ pathLength: 1 }}
							animate={{ pathLength: [0, 1, 0] }}
							transition={{
								duration: 1.25,
								ease: "easeInOut",
								repeat: Infinity,
								repeatDelay: 0.5,
							}}
							d="M142.293 1C106.854 16.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
							stroke="#FACC15"
							strokeWidth="3"
						/>
					</svg>
				</span>
				<span className="relative inline-block text-gray-700">
					<span className="strike-animate">efficiently</span>
				</span>
			</h1>
		</div>
	);
};
