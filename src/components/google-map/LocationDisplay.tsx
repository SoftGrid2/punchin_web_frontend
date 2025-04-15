"use client";

import React, { useEffect, useState } from "react";

interface LocationDisplayProps {
	locations: google.maps.LatLngLiteral[];
	onLocationUpdate: (location: string) => void;
}

export default function LocationDisplay({
	locations,
	onLocationUpdate,
}: LocationDisplayProps) {
	const [locationName, setLocationName] = useState("Fetching location...");

	useEffect(() => {
		if (!locations.length || !window.google) return;

		const centerLat =
			locations.reduce((sum, loc) => sum + loc.lat, 0) / locations.length;
		const centerLng =
			locations.reduce((sum, loc) => sum + loc.lng, 0) / locations.length;
		const center = { lat: centerLat, lng: centerLng };

		const geocoder = new google.maps.Geocoder();
		geocoder.geocode({ location: center }, (results, status) => {
			// ✅ Check if results exist and are not null
			if (status === "OK" && results && results.length > 0) {
				const formattedAddress = results[0].formatted_address;
				setLocationName(formattedAddress);
				onLocationUpdate(formattedAddress); // Update input field
			} else {
				setLocationName("Unknown Location");
				onLocationUpdate("Unknown Location");
			}
		});
	}, [locations, onLocationUpdate]);

	return <div className=""></div>;
}
