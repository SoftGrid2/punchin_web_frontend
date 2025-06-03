"use client";

import { useEffect, useRef, useState } from "react";
import { trackUserLocation, getEmployeeById } from "utils/api"; // updated import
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

		if (!navigator.geolocation) {
			setError("Geolocation not supported.");
			setLoading(false);
			return;
		}

		const trackLocation = async () => {
			navigator.geolocation.getCurrentPosition(
				async (position) => {
					const { latitude, longitude } = position.coords;

					try {
						await trackUserLocation(userId, latitude, longitude);
						const user = await getEmployeeById(userId);
						const locations = user.location || [];

						setCheckInData(locations);
						setShowPopup(true);
					} catch (err) {
						console.error(err);
						setError("Error tracking or fetching locations.");
						setCheckInData([]);
						setShowPopup(true);
					}
				},
				(err) => {
					console.error(err);
					setError("Permission denied or location unavailable.");
				}
			);
		};

		// First tracking immediately
		await trackLocation();
		setLoading(false);

		// Clear any existing interval
		if (locationIntervalRef.current) {
			clearInterval(locationIntervalRef.current);
		}

		// Set tracking interval (2 minutes)
		locationIntervalRef.current = setInterval(trackLocation, 2 * 60 * 1000);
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
					checkInData={checkInData}
					onClose={() => setShowPopup(false)}
				/>
			)}
		</div>
	);
}
