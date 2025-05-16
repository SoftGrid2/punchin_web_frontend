"use client";

import React, { useEffect, useState, useRef } from "react";
import {
	GoogleMap,
	useJsApiLoader,
	Polygon,
	StandaloneSearchBox,
	LoadScript,
} from "@react-google-maps/api";
import { Search } from "lucide-react";

const containerStyle: React.CSSProperties = {
	width: "100%",
	height: "400px",
	position: "relative",
};

const center = {
	lat: 18.563175,
	lng: 73.937031,
};

interface GoogleMapComponentProps {
	onShapeComplete: (
		coordinates: google.maps.LatLngLiteral[],
		shapeType: string
	) => void;
	selectedBranchCount: number;
}
<LoadScript
	googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}
	libraries={["drawing", "places"]}></LoadScript>;

export default function GoogleMapComponent({
	onShapeComplete,
	selectedBranchCount,
}: GoogleMapComponentProps) {
	const { isLoaded } = useJsApiLoader({
		id: "google-map-script",
		googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
		libraries: ["drawing", "places"], // ✅ Load "places" library
	});

	const [map, setMap] = useState<google.maps.Map | null>(null);
	const [polygonPath, setPolygonPath] = useState<google.maps.LatLngLiteral[]>(
		[]
	);
	const [showSearch, setShowSearch] = useState(false); // ✅ State to toggle search input
	const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null);
	const searchContainerRef = useRef<HTMLDivElement | null>(null);
	const [drawnPolygons, setDrawnPolygons] = useState<google.maps.Polygon[]>([]);
	const drawingManagerRef = useRef<google.maps.drawing.DrawingManager | null>(
		null
	);

	useEffect(() => {
		if (!map) return;

		const drawingManager = new google.maps.drawing.DrawingManager({
			drawingMode: google.maps.drawing.OverlayType.POLYGON,
			drawingControl: true,
			drawingControlOptions: {
				position: google.maps.ControlPosition.TOP_CENTER,
				drawingModes: [google.maps.drawing.OverlayType.POLYGON],
			},
		});

		drawingManager.setMap(map);
		drawingManagerRef.current = drawingManager;

		const listener = google.maps.event.addListener(
			drawingManager,
			"overlaycomplete",
			(event: google.maps.drawing.OverlayCompleteEvent) => {
				if (event.type === google.maps.drawing.OverlayType.POLYGON) {
					const polygon = event.overlay as google.maps.Polygon;

					// Convert to LatLngLiteral[]
					const shapeCoordinates = polygon
						.getPath()
						.getArray()
						.map((latLng) => ({
							lat: latLng.lat(),
							lng: latLng.lng(),
						}));

					// Add polygon to state
					setDrawnPolygons((prev) => {
						const updated = [...prev, polygon];

						// Stop drawing if reached the branch limit
						if (updated.length >= selectedBranchCount && drawingManager) {
							drawingManager.setDrawingMode(null); // Disable drawing
						}

						return updated;
					});

					// Send coordinates to parent
					onShapeComplete(shapeCoordinates, "polygon");
				}
			}
		);

		// Cleanup
		return () => {
			drawingManager.setMap(null);
			google.maps.event.removeListener(listener);
		};
	}, [map, selectedBranchCount, onShapeComplete]);

	const onLoad = (map: google.maps.Map) => {
		setMap(map);
	};

	const onUnmount = () => {
		setMap(null);
	};

	// ✅ Handle Location Search
	const handlePlacesChanged = () => {
		if (searchBoxRef.current) {
			const places = searchBoxRef.current.getPlaces();
			if (places && places.length > 0) {
				const place = places[0];
				if (place.geometry?.location && map) {
					const newCenter = {
						lat: place.geometry.location.lat(),
						lng: place.geometry.location.lng(),
					};
					map.panTo(newCenter);
				}
			}
		}
	};

	const handleResetPolygons = () => {
		// Remove polygons from map
		drawnPolygons.forEach((polygon) => polygon.setMap(null));
		setDrawnPolygons([]);

		// Re-enable drawing if it was disabled
		if (drawingManagerRef.current) {
			drawingManagerRef.current.setDrawingMode(
				google.maps.drawing.OverlayType.POLYGON
			);
		}
	};

	if (!isLoaded) {
		return <div>Loading Map...</div>;
	}

	return (
		<div style={{ position: "relative" }}>
			{/* ✅ Search Box and Icon (Above Fullscreen Button) */}
			<div
				ref={searchContainerRef}
				style={{
					position: "absolute",
					top: "60px",
					right: "10px",
					zIndex: 1000,
					backgroundColor: showSearch ? "white" : "transparent",
					display: "flex",
					alignItems: "center",
				}}>
				{showSearch ? (
					<StandaloneSearchBox
						onLoad={(ref) => (searchBoxRef.current = ref)}
						onPlacesChanged={handlePlacesChanged}>
						<input
							type="text"
							placeholder="Search location..."
							className="p-2 rounded w-[200px]"
							autoFocus
						/>
					</StandaloneSearchBox>
				) : (
					<button
						onClick={() => setShowSearch(true)}
						className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
						<Search size={20}>Search</Search>
					</button>
				)}
			</div>

			{/* ✅ Google Map */}
			<GoogleMap
				mapContainerStyle={containerStyle}
				center={center}
				zoom={50}
				onLoad={onLoad}
				onUnmount={onUnmount}>
				{drawnPolygons.map((polygon, index) => (
					<Polygon
						key={index}
						paths={polygon
							.getPath()
							.getArray()
							.map((latLng) => ({
								lat: latLng.lat(),
								lng: latLng.lng(),
							}))}
						options={{ fillColor: "#FF0000", fillOpacity: 0.35 }}
					/>
				))}
			</GoogleMap>
			<button
				onClick={handleResetPolygons}
				className="absolute bottom-4 left-4 z-10 bg-indigo-600 px-4 py-2 rounded shadow text-white  hover:bg-indigo-700">
				Reset Location
			</button>
		</div>
	);
}
