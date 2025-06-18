"use client";

import { X, Plus, Minus } from "lucide-react";
import Image from "next/image";

interface Props {
	checkInData: {
		dateTime: string;
		latitude: string;
		longitude: string;
	}[];
	onClose: () => void;
}

export default function CheckInDetails({ checkInData, onClose }: Props) {
	return (
		<div className="fixed inset-0 bg-black/30 bg-opacity-50 flex items-center justify-center z-50">
			<div className="w-full max-w-md bg-white rounded-lg overflow-hidden shadow-lg">
				{/* Header */}
				<div className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
					<h2 className="text-xl font-semibold">Check In Details</h2>
					<button onClick={onClose}>
						<X className="h-6 w-6 cursor cursor-pointer" />
					</button>
				</div>

				{/* Content */}
				<div className="max-h-[70vh] overflow-y-auto">
					<div className="grid grid-cols-3 px-6 py-3 border-b">
						<div className="font-medium">Time</div>
						<div className="font-medium">Latitude</div>
						<div className="font-medium">Longitude</div>
					</div>

					{checkInData.length === 0 ? (
						<p className="text-gray-500 text-sm mt-4 text-center">
							No check-in data available yet.
						</p>
					) : (
						checkInData.map((entry, index) => (
							<div key={index} className="grid grid-cols-3 px-6 py-3 border-b">
								<p className="font-semibold">{entry.dateTime}</p>
								<p>{entry.latitude}</p>
								<p>{entry.longitude}</p>
							</div>
						))
					)}

					{/* Map (Static image as placeholder) */}
					{/* <div className="px-6 py-4">
						<h3 className="font-medium mb-2">Map</h3>
						<div className="relative h-32 w-full rounded overflow-hidden">
							<Image
								src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Frame%201000009527-LXL6helI5fSsAIT368hnoF1kjv9plT.png"
								alt="Location map"
								fill
								className="object-cover"
							/>
							<div className="absolute right-2 bottom-2 flex flex-col bg-white rounded shadow">
								<button className="p-1 border-b">
									<Plus className="h-4 w-4" />
								</button>
								<button className="p-1">
									<Minus className="h-4 w-4" />
								</button>
							</div>
						</div>
					</div> */}
				</div>

				<div className="px-6 py-4">
					<button
						onClick={onClose}
						className="w-full py-3 text-indigo-600 font-medium border border-indigo-600 rounded-md cursor cursor-pointer">
						Close
					</button>
				</div>
			</div>
		</div>
	);
}
