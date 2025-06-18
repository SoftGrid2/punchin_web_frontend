"use client";

import { useEffect, useRef, useState } from "react";
import { getUserLocationHistory } from "utils/api"; // updated import
import CheckInDetails from "./check-in-details";

interface Props {
	userId: string;
}

export default function LocationTrackerWithPopup({ userId }: Props) {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [showPopup, setShowPopup] = useState(false);
	const [checkInData, setCheckInData] = useState<
		{ time: string; latitude: string; longitude: string }[]
	>([]);

	const locationIntervalRef = useRef<NodeJS.Timeout | null>(null);

	const handleTrack = async () => {
		setLoading(true);
		setError("");

		try {
			// ✅ Directly fetch location history by userId (from server)
			const data = await getUserLocationHistory(userId);
			const locations = data.locations || [];
			console.log("📍", locations);

			// ✅ Update UI with fetched data
			setCheckInData(locations);
			setShowPopup(true);
		} catch (err) {
			console.error("❌ Error fetching location history:", err);
			setError("Error fetching location history.");
			setCheckInData([]);
			setShowPopup(true);
		} finally {
			setLoading(false);
		}

		// ❌ Remove geolocation & interval logic since it's not needed anymore
	};

	// Optional: Stop tracking when the component unmounts
	useEffect(() => {
		return () => {
			if (locationIntervalRef.current) {
				clearInterval(locationIntervalRef.current);
			}
		};
	}, []);

	return (
		<div className="flex flex-col items-center gap-4">
			<button
				onClick={handleTrack}
				disabled={loading}
				className="px-8 w-full px-4 py-2 mt-2 mr-8 bg-indigo-600 text-white cursor-pointer rounded-md hover:bg-indigo-700 disabled:opacity-50">
				{loading ? "Tracking..." : "Track "}
			</button>

			{showPopup && (
				<CheckInDetails
					checkInData={checkInData.map(({ time, ...rest }) => ({
						dateTime: time,
						...rest,
					}))}
					onClose={() => setShowPopup(false)}
				/>
			)}
		</div>
	);
}
