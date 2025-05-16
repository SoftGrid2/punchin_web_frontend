"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useUserStore } from "utils/store/useAuthStore";
interface NotificationSuccessProps {
	companyName: string;
}

const NotificationSuccess: React.FC<NotificationSuccessProps> = ({
	companyName,
}) => {
	const router = useRouter();
	const shapes = [
		{ x: -40, y: -40, size: 15, shape: "circle" },
		{ x: 50, y: -60, size: 20, shape: "square" },
		{ x: -50, y: 30, size: 12, shape: "circle" },
		{ x: 60, y: 20, size: 18, shape: "square" },
		{ x: -20, y: 60, size: 10, shape: "circle" },
		{ x: 70, y: -30, size: 16, shape: "square" },
		{ x: -60, y: -20, size: 14, shape: "circle" },
		{ x: 30, y: 50, size: 20, shape: "square" },
		{ x: -30, y: 70, size: 12, shape: "circle" },
		{ x: 80, y: 40, size: 14, shape: "square" },
	];
	const handleDone = () => {
		const router = useRouter();
		const getQueryParams = useUserStore((state) => state.getQueryParams);
		const queryParams = getQueryParams();
		router.push(`/dashboard${queryParams}`);
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center p-4 bg-black/50">
			<div className="bg-white w-full max-w-md rounded-3xl shadow-lg overflow-hidden p-6 relative">
				{/* Success Icon with Animation */}
				<div className="flex justify-center mb-6 relative">
					{/* Animated Floating Shapes */}
					{shapes.map((shape, index) => (
						<motion.div
							key={index}
							className={`absolute ${
								shape.shape === "square" ? "rounded-md" : "rounded-full"
							} bg-indigo-00`}
							style={{
								width: shape.size,
								height: shape.size,
							}}
							initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
							animate={{ opacity: 0, scale: 2, x: shape.x, y: shape.y }}
							transition={{
								duration: 1.8,
								delay: index * 0.1,
								ease: "easeOut",
							}}
						/>
					))}

					{/* Animated Outer Circle (Pulsating Effect) */}
					<motion.div
						className="h-32 w-32 rounded-full bg-indigo-200 flex items-center justify-center relative"
						initial={{ scale: 0 }}
						animate={{ scale: [1, 1.1, 1] }} // Pulsating effect
						transition={{
							duration: 1.5,
							repeat: Infinity,
							repeatType: "reverse",
							ease: "easeInOut",
						}}>
						{/* Animated Middle Circle (Bounce In) */}
						<motion.div
							className="h-24 w-24 rounded-full bg-indigo-600 flex items-center justify-center"
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ type: "spring", stiffness: 100, damping: 10 }}>
							{/* Inner Circle with Check */}
							<motion.div
								className="h-16 w-16 rounded-full bg-indigo-600 flex items-center justify-center"
								initial={{ scale: 0, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{
									type: "spring",
									stiffness: 80,
									damping: 15,
									duration: 1.2,
								}}>
								<Check size={32} className="text-white" />
							</motion.div>
						</motion.div>
					</motion.div>
				</div>

				{/* Success Message */}
				<div className="text-center mb-8">
					<h2 className="text-xl font-medium text-green-600 mb-3">
						Company Registered Successfully!
					</h2>
					<p className="text-gray-600">
						<strong>{companyName}</strong> has been registered successfully.
					</p>
				</div>

				{/* Done Button */}
				<button
					onClick={handleDone}
					className="w-full p-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
					Done
				</button>
			</div>
		</div>
	);
};

export default NotificationSuccess;
