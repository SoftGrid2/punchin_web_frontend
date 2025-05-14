"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import Lottie Player without SSR
const Player = dynamic(
	() => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
	{ ssr: false }
);

const SuccessPage = () => {
	const searchParams = useSearchParams();
	const router = useRouter();

	const [loading, setLoading] = useState(true);
	const [companyId, setCompanyId] = useState("");
	const [companyName, setCompanyName] = useState("");

	useEffect(() => {
		const id = searchParams.get("companyId");
		const name = searchParams.get("companyName");

		if (id && name) {
			setCompanyId(id);
			setCompanyName(name);
			setLoading(false);
		}
	}, [searchParams]);

	// Auto-redirect after 5 seconds
	useEffect(() => {
		if (!loading) {
			const timer = setTimeout(() => {
				const dashboardUrl = `/dashboard?companyId=${encodeURIComponent(
					companyId
				)}&companyName=${encodeURIComponent(companyName)}`;
				console.log("🚀 Redirecting to:", dashboardUrl);
				router.push(dashboardUrl);
			}, 5000);

			return () => clearTimeout(timer);
		}
	}, [loading, companyId, companyName, router]);

	return (
		<div className="relative flex flex-col items-center justify-center min-h-screen bg-white overflow-hidden">
			{/* Lottie Confetti Animation */}
			<div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-80">
				<Player
					autoplay
					loop={false}
					src="/success.json"
					style={{ width: "100%", height: "100%" }}
				/>
			</div>

			<div className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 max-w-lg text-center">
				<h1 className="text-3xl font-bold text-green-600 mb-4">🎉 Success!</h1>
				<p className="text-lg text-gray-700 mb-2">
					Your company has been successfully registered.
				</p>
				<div className="mt-4 mb-2">
					<p>{companyName}</p>
				</div>
			</div>
		</div>
	);
};

export default SuccessPage;
