// utils/reverseGeoCode.ts

export const reverseGeocode = async (
	lat: number,
	lng: number
): Promise<string> => {
	try {
		const response = await fetch(
			`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`
		);
		const data = await response.json();
		return data.display_name || "Unknown location";
	} catch (err) {
		console.error("Reverse geocoding failed:", err);
		return "Unknown location";
	}
};
