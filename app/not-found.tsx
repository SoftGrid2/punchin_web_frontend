"use client";
import dynamic from "next/dynamic";

// Dynamically import Player with SSR disabled
const Player = dynamic(
	() => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
	{ ssr: false }
);

export default function NotFound() {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-white">
			<div className="flex items-center space-x-4">
				
				<div className="w-96 h-96">
					<Player
						autoplay
						loop
						src="/animation.json"
						style={{ height: "100%", width: "100%" }}
					/>
				</div>
				
			</div>
			<p className="mt-2 text-gray-700">
				We could not find the page you’re looking for.
			</p>
		</div>
	);
}
