"use client";

import React, { useEffect, useState, useRef } from "react";
import {
	GoogleMap,
	useJsApiLoader,
	Polygon,
	StandaloneSearchBox,
	LoadScript,
} from "@react-google-maps/api";
import { Search } from "lucide-react"; // ✅ Import a search icon from Lucide or use any icon library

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
}
<LoadScript
	googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}
	libraries={["drawing", "places"]}></LoadScript>;

export default function GoogleMapComponent({
	onShapeComplete,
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

	useEffect(() => {
		if (map) {
			const drawingManager = new google.maps.drawing.DrawingManager({
				drawingMode: google.maps.drawing.OverlayType.POLYGON,
				drawingControl: true,
				drawingControlOptions: {
					position: google.maps.ControlPosition.TOP_CENTER,
					drawingModes: [google.maps.drawing.OverlayType.POLYGON],
				},
			});

			drawingManager.setMap(map);
			google.maps.event.addListener(
				drawingManager,
				"overlaycomplete",
				(event: google.maps.drawing.OverlayCompleteEvent) => {
					if (event.type === google.maps.drawing.OverlayType.POLYGON) {
						const polygon = event.overlay as google.maps.Polygon;
						const shapeCoordinates = polygon
							.getPath()
							.getArray()
							.map((latLng: google.maps.LatLng) => ({
								lat: latLng.lat(),
								lng: latLng.lng(),
							}));

						setPolygonPath(shapeCoordinates);
						onShapeComplete(shapeCoordinates, "polygon");
					}
				}
			);
		}

		// ✅ Close search box when clicking outside
		const handleClickOutside = (event: MouseEvent) => {
			if (
				searchContainerRef.current &&
				!searchContainerRef.current.contains(event.target as Node)
			) {
				setShowSearch(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [map, onShapeComplete]);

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
						<Search size={20} />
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
				{polygonPath.length > 0 && (
					<Polygon
						paths={polygonPath}
						options={{ fillColor: "#FF0000", fillOpacity: 0.35 }}
					/>
				)}
			</GoogleMap>
		</div>
	);
}
