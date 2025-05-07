"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuroraText } from "@/components/ui/magicui/aurora-text";
import CheckInCard from "app/components/ui/Landingpage/CardContainer";
import Footer from "app/components/ui/Landingpage/Footer";
import Header from "app/components/ui/Landingpage/Header";

export default function Work() {
	const [showIframe, setShowIframe] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setShowIframe(true), 200); // slight delay
		return () => clearTimeout(timer);
	}, []);

	const cardData = [
		{
			title: "Check In Employees",
			description:
				"Mark their attendance using a mobile app. The process is quick and ensures accurate time tracking.",
			image: "/checkin.png",
		},
		{
			title: "Check Out Employees",
			description:
				"Employees mark the end of their workday by clocking out through the same method used for clocking in.",
			image: "/checkout1.png",
		},
		{
			title: "Automated Reports",
			description:
				"Generate detailed attendance and performance reports automatically for management.",
			image: "/report.png",
		},
	];

	return (
		<div className="bg-[#030014]">
			<Header />
			<div className="bg-[#030014] min-h-screen relative overflow-hidden">
				{/* === Background Spline iframe with smooth loading === */}
				<div className="absolute inset-0 z-10 pointer-events-none">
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
								src="https://my.spline.design/futuristicmapinterface-klRw97P0iaOgM1axnqQtGgRS/"
								frameBorder="0"
								width="100%"
								height="100%"
								className="w-full h-full blur-md"
							/>
						)}
					</AnimatePresence>
				</div>

				{/* How It Works Section */}
				<div className="relative z-30 flex flex-col items-center pt-20 px-4 text-white">
					<h1 className="text-4xl font-bold mb-8">
						How it <AuroraText>works</AuroraText>
					</h1>

					<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-6xl">
						{cardData.map((card, index) => (
							<CheckInCard
								key={index}
								title={card.title}
								description={card.description}
								image={card.image}
							/>
						))}
					</div>
				</div>

				{/* Footer */}
				<div className="relative z-30">
					<Footer />
				</div>
			</div>
		</div>
	);
}
