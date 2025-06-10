"use client";

import { useState } from "react";
import { trackUserLocation } from "utils/api";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";
interface TrackButtonProps {
	userId: string;
}

export default function TrackButton({ userId }: TrackButtonProps) {
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState("");

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);


	const handleTrack = async () => {
		setLoading(true);
		setSuccess(false);
		setError("");

		if (!navigator.geolocation) {
			setError("Geolocation is not supported by your browser");
			setLoading(false);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			async (position) => {
				const { latitude, longitude } = position.coords;

				try {
					await trackUserLocation(userId, latitude, longitude);
					setSuccess(true);
				} catch (err) {
					setError("Failed to track location");
				} finally {
					setLoading(false);
				}
			},
			(err) => {
				setError("Unable to retrieve your location");
				setLoading(false);
			}
		);
	};

	return (
		<div className="flex flex-col items-center gap-2">
			<button
				onClick={handleTrack}
				disabled={loading}
				className={`px-4 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition ${
					loading ? "opacity-50 cursor-not-allowed" : ""
				}`}>
				{loading ? "Tracking..." : "Track Location"}
			</button>

			{success && (
				<p className="text-green-600 text-sm">Location tracked successfully!</p>
			)}
			{error && <p className="text-red-600 text-sm">{error}</p>}
		</div>
	);
}
