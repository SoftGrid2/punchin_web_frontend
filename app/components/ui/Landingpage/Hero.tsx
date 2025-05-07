"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuroraText } from "@/components/ui/magicui/aurora-text";

const Hero = () => {
	const [showIframe, setShowIframe] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setShowIframe(true), 200); // slight delay
		return () => clearTimeout(timer);
	}, []);

	return (
		<div className="min-h-screen relative overflow-hidden">
			{/* Iframe Wrapper with smooth fade-in */}
			<div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none select-none">
				<AnimatePresence>
					{!showIframe && (
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="w-full h-full bg-gradient-to-br from-[#0f0f1a] to-[#1a1a2e] animate-pulse"
						/>
					)}
				</AnimatePresence>

				<AnimatePresence>
					{showIframe && (
						<motion.iframe
							key="iframe"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 1 }}
							src="https://my.spline.design/glowingplanetparticles-Mb5TV3svBD0MAaGEFQQyRqep/"
							frameBorder="0"
							className="w-full h-full object-cover"
							allowFullScreen
						/>
					)}
				</AnimatePresence>
			</div>

			{/* Bottom mask or overlay */}
			<div className="absolute bottom-4 right-0 w-[180px] h-[40px] bg-[#030014] z-10 pointer-events-none"></div>

			{/* Hero Content */}
			<div className="relative z-20 flex flex-col items-center justify-center text-center text-white px-4 py-20 sm:py-24 md:py-32 lg:py-40">
				<div className="max-w-3xl w-full">
					<motion.h1
						initial={{ opacity: 0, y: -40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mt-36 sm:mt-20 md:mt-24">
						Simplified employee attendance tracking with Ease,{" "}
						<AuroraText>reliability and efficiency</AuroraText>
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3, duration: 0.7 }}
						className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 font-medium">
						Say goodbye to attendance hassles—simplify workforce management!
					</motion.p>
				</div>
			</div>
		</div>
	);
};

export default Hero;
