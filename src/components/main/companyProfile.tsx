"use client";

import React from "react";
import { useRouter } from "next/navigation"; // ✅ use Next.js router
import { MapPin, UserPlus2 } from "lucide-react";
import { motion } from "framer-motion";

interface CompleteProfileModalProps {
	onClose: () => void;
}

const CompleteProfileModal: React.FC<CompleteProfileModalProps> = ({
	onClose,
}) => {
	const router = useRouter();

	const handleContinue = () => {
		const userCookie = JSON.parse(
			decodeURIComponent(
				document.cookie.replace(
					/(?:(?:^|.*;\s*)user\s*=\s*([^;]*).*$)|^.*$/,
					"$1"
				)
			)
		);
		const { id, companyId, companyName, role } = userCookie;
		const url = `company-registration?id=${id}&companyId=${companyId}&companyName=${encodeURIComponent(
			companyName
		)}&role=${encodeURIComponent(role)}`;
		router.push(url);
	};

	// const handleSkip = () => {
	// 	const userCookie = JSON.parse(
	// 		decodeURIComponent(
	// 			document.cookie.replace(
	// 				/(?:(?:^|.*;\s*)user\s*=\s*([^;]*).*$)|^.*$/,
	// 				"$1"
	// 			)
	// 		)
	// 	);
	// 	const { id, companyId, companyName } = userCookie;
	// 	const url = `/dashboard?id=${id}&companyId=${companyId}&companyName=${companyName}`;

	// 	onClose();
	// 	setTimeout(() => {
	// 		router.push(url);
	// 	}, 100);
	// };

	return (
		<div className="fixed  inset-0 bg-black/20 bg-opacity-50 flex justify-center items-center z-50">
			<motion.div
				initial={{ opacity: 0, y: 100 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, y: 100 }}
				transition={{ duration: 1, type: "spring", stiffness: 50 }}
				className="bg-[#2C4EFF] text-white rounded-lg p-6 relative">
				<button
					className="absolute top-3 right-4 text-white text-2xl font-bold cursor cursor-pointer"
					onClick={onClose}>
					&times;
				</button>
				<h2 className="text-2xl font-bold mb-2">Complete your profile</h2>
				<p className="mb-4 w-[95%]">
					You're almost there! To unlock the full potential of your dashboard,
					please complete your company profile.
				</p>
				<ul className="mb-6 space-y-2">
					<li className="flex items-center">
						<span className="mr-2">
							<MapPin className="w-4" />
						</span>
						Select your operational zone to better organize regional workflows.
					</li>
					<li className="flex items-center">
						<span className="mr-2">
							<UserPlus2 className="w-4" />
						</span>
						Add your employees effortlessly and manage them in one place.
					</li>
					<li className="flex items-center">
						<span className="mr-2">📋</span>
						Set your full-day and half-day hours for accurate attendance
						tracking.
					</li>
					<li className="flex items-center">
						<span className="mr-2">⏳</span>
						Define late arrival and early leave allowances with ease. at policy
						tab
					</li>
				</ul>
				<div className="flex justify-end gap-12">
					{/* <button
						onClick={handleSkip}
						className="bg-white text-[#2C4EFF] px-12 py-2 rounded hover:bg-gray-100 transition cursor-pointer">
						Skip
					</button> */}
					<button
						onClick={handleContinue}
						className="bg-white text-[#2C4EFF] px-12 py-2 rounded hover:bg-gray-100 transition cursor-pointer">
						Continue
					</button>
				</div>
			</motion.div>
		</div>
	);
};

export default CompleteProfileModal;
