"use client";

import { useCallback, useState, useEffect } from "react";
import { Camera, Upload } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/main/input";
import { Button } from "@/components/main/button";
import { Card } from "@/components/main/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/main/select";
import { Textarea } from "@/components/ui/utilitycomponents/textarea";
import { cn } from "@/lib/utils";
import GoogleMapComponent from "@/components/google-map/googleMap";
import LocationDisplay from "@/components/google-map/LocationDisplay";
import { companyProfile, saveCompanyLocation } from "utils/api";
import { useRouter } from "next/navigation";
// Company types data
const companyTypes = [
	"Private Limited",
	"Public Limited",
	"Partnership",
	"Sole Proprietorship",
	"LLP",
	"Other",
];
import Cookies from "js-cookie";
export interface GoogleMapComponentProps {
	onShapeComplete: (coordinates: google.maps.LatLngLiteral[]) => void;
	isDrawing: boolean;
}
export default function CompanyRegistration() {
	const searchParams = useSearchParams();
	const router = useRouter(); // ✅ Ensure companyId is stored in state
	const [companyDetails, setCompanyDetails] = useState({
		companyId: "",
		companyName: "",
		phone: "",
		email: "",
		website: "",
		address: "",
		city: "",
		state: "",
		zipCode: "",
		industry: "",
		employeesCount: "",
		branch: "",
		logo: "" as string | File,
		companyType: "",
		documents: undefined as FileList | undefined,
		locations: [] as string[],
	});
	const [branchCount, setBranchCount] = useState<number>(0);
	const companyIdFromURL = searchParams.get("companyId") || "";
	const companyNameFromURL = searchParams.get("companyName") || "";
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isDrawing, setIsDrawing] = useState(false);

	const [token, setToken] = useState<string | null>(null);

	const [step, setStep] = useState(1);
	const [logoFile, setLogoFile] = useState<File | null>(null);
	const [selectedCoordinates, setSelectedCoordinates] = useState<
		google.maps.LatLngLiteral[]
	>([]);
	const [selectedLocationName, setSelectedLocationName] = useState<string>("");

	const [selectedLocation, setSelectedLocation] = useState("");
	const [branchLocations, setBranchLocations] = useState<string[]>([]);
	const [branchCoordinates, setBranchCoordinates] = useState<
		google.maps.LatLngLiteral[][]
	>([]);

	const [uploadedDocuments, setUploadedDocuments] = useState<File[]>([]);
	const [locations, setLocations] = useState<string[]>([]); // Add this state for locations
	const handleLocationUpdate = (locationName: string) => {
		setSelectedLocation(locationName); // Update input field with the location name
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		setLogoFile(file); // ✅ Store file in state
		setCompanyDetails((prev) => ({ ...prev, logo: file })); // ✅ Update company details
	};

	const handleDocumentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const files = event.target.files;
		if (files && files.length > 0) {
			setCompanyDetails((prev) => ({
				...prev,
				documents: files,
			}));
		}
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const updatedCompanyDetails = {
			...companyDetails,
			companyId: companyIdFromURL || "",
		};

		const formData = new FormData();

		// Append files
		if (logoFile) formData.append("logo", logoFile);
		if ((updatedCompanyDetails.documents ?? []).length > 0) {
			(updatedCompanyDetails.documents
				? Array.from(updatedCompanyDetails.documents)
				: []
			).forEach((file) => {
				formData.append("documents", file);
			});
		}

		// Append fields
		Object.keys(updatedCompanyDetails).forEach((key) => {
			const value =
				updatedCompanyDetails[key as keyof typeof updatedCompanyDetails];
			if (value !== null && value !== undefined) {
				formData.append(key, String(value));
			}
		});

		// Append locations
		if (Array.isArray(locations) && locations.length > 0) {
			formData.append("locations", JSON.stringify(locations));
		}

		console.log("🔹 FormData before submission:");
		for (let [key, value] of formData.entries()) {
			console.log(`🔹 ${key}:`, value);
		}

		try {
			const response = await companyProfile(
				null, // Pass null for logoFile if not available
				null, // Pass null for documentFiles if not available
				{ ...companyDetails, companyId: companyIdFromURL || "" } // Pass companyDetails as the third argument
			);

			console.log("✅ Profile Created Successfully:", response);
			setStep(2); // Move to next step
		} catch (error) {
			console.error("❌ Error uploading files & submitting profile:", error);
		}
	};

	const handleLocationSubmit = async (): Promise<boolean> => {
		setIsSubmitting(true);

		try {
			// Get the auth token
			const token = Cookies.get("token");
			if (!token) {
				console.error("❌ No authentication token found in cookies.");
				setIsSubmitting(false);
				return false;
			}

			// Submit company profile
			const response = await companyProfile(
				logoFile,
				companyDetails.documents || null,
				{ ...companyDetails, companyIdFromURL }
			);

			// Validate response
			if (
				!response ||
				!response.profile ||
				!response.profile.companyId ||
				typeof response.profile.companyId !== "string"
			) {
				console.error(
					"❌ Invalid or missing company profile in response:",
					response
				);
				setIsSubmitting(false);
				return false;
			}

			const companyId = response.profile.companyId;
			const companyName =
				response.profile.companyName || companyDetails.companyName || "Company";

			// Call saveCompanyLocation to save the location data
			const locationSaveResponse = await saveCompanyLocation(
				companyId,
				companyDetails.locations
			);
			if (!locationSaveResponse) {
				console.error("❌ Failed to save company location.");
				setIsSubmitting(false);
				return false;
			}

			// Proceed to success page
			const successUrl = `/success?companyId=${encodeURIComponent(
				companyId
			)}&companyName=${encodeURIComponent(companyName)}`;
			console.log("✅ Redirecting to:", successUrl);
			router.push(successUrl);

			return true;
		} catch (error) {
			console.error("❌ Error uploading files & submitting profile:", error);
			setIsSubmitting(false);
			return false;
		}
	};

	const handleBranchCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const count = parseInt(e.target.value, 10) || 0;
		setBranchCount(count);

		// ✅ Reset locations when branch count changes
		setBranchLocations(new Array(count).fill(""));
		setBranchCoordinates(new Array(count).fill([]));
	};

	const handleShapeComplete = useCallback(
		async (coordinates: google.maps.LatLngLiteral[]) => {
			if (!companyDetails.companyId) return;
			if (typeof setIsDrawing === "function") {
				setIsDrawing(false);
			}
			const result = await saveCompanyLocation(
				companyDetails.companyId,
				coordinates
			);
			if (!result) {
				console.error("❌ Location save failed");
				return;
			}

			console.log("✅ Location saved:", result);

			const geocoder = new google.maps.Geocoder();
			geocoder.geocode({ location: coordinates[0] }, (results, status) => {
				if (status === "OK" && results && results.length > 0) {
					const locationName = results[0].formatted_address;

					if (!selectedCoordinates.length) {
						// ✅ First location is the default company location
						setSelectedCoordinates(coordinates);
						setSelectedLocation(locationName);
					} else {
						// ✅ Find next available branch slot
						const branchIndex = branchLocations.findIndex((loc) => loc === "");
						if (branchIndex !== -1) {
							setBranchCoordinates((prev) => {
								const newCoordinates = [...prev];
								newCoordinates[branchIndex] = coordinates;
								return newCoordinates;
							});

							setBranchLocations((prev) => {
								const newLocations = [...prev];
								newLocations[branchIndex] = locationName;
								return newLocations;
							});
						}
					}

					setIsDrawing(false);
				} else {
					console.error("❌ Geocoding failed:", status);
				}
			});
		},
		[companyDetails.companyId, selectedCoordinates, branchLocations]
	);

	const handleBranchLocationUpdate = (index: number, location: string) => {
		setBranchLocations((prev) => {
			const updated = [...prev];
			updated[index] = location;
			return updated;
		});
	};

	useEffect(() => {
		if (companyIdFromURL) {
			console.log("✅ Extracted Company ID:", companyIdFromURL);
			setCompanyDetails((prev) => ({
				...prev,
				companyId: companyIdFromURL,
			}));
		}

		if (companyNameFromURL) {
			// Decode URI component in case of spaces or special characters
			const decodedCompanyName = decodeURIComponent(companyNameFromURL);
			console.log("✅ Extracted Company Name:", decodedCompanyName);

			setCompanyDetails((prev) => ({
				...prev,
				companyName: decodedCompanyName,
			}));
		}
	}, [companyIdFromURL, companyNameFromURL]);

	function removeDocument(index: number): void {
		throw new Error("Function not implemented.");
	}

	return (
		<div className="container mx-auto mb-4">
			{/* Progress Steps */}
			<div className="flex justify-end mb-4 mr-8 mt-4">
				<div className="flex items-center gap-2">
					<div className="flex items-center ">
						<div
							className={cn(
								"w-8 h-8 rounded-full flex items-center justify-center text-sm cursor-pointer",
								step >= 1 ? "bg-indigo-600 text-white" : "bg-gray-200"
							)}
							onClick={() => setStep(1)}>
							1
						</div>
						<div
							className={cn(
								"w-12 h-0.5 mx-2",
								step >= 2 ? "bg-indigo-600" : "bg-gray-200"
							)}
						/>
					</div>
					<div
						className={cn(
							"w-8 h-8 rounded-full flex items-center justify-center text-sm cursor-pointer",
							step >= 2 ? "bg-indigo-600 text-white" : "bg-gray-200"
						)}
						onClick={() => setStep(2)}>
						2
					</div>
				</div>
			</div>
			<form onSubmit={handleSubmit}>
				{step === 1 ? (
					<Card className="max-w-4xl mx-auto p-6">
						<h1 className="text-2xl font-semibold text-indigo-600 mb-8">
							Company Details
						</h1>

						{/* Logo Upload */}
						<div className="flex justify-center mb-8">
							<div className="relative">
								<label
									htmlFor="logo-upload"
									className="block text-sm font-medium text-gray-700 mb-2 text-center">
									Company Logo
								</label>
								<div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden relative">
									<input
										type="file"
										accept="image/*"
										id="logo-upload"
										className="hidden"
										onChange={handleFileChange}
									/>
									{companyDetails.logo ? (
										<Image
											src={
												typeof companyDetails.logo === "string"
													? companyDetails.logo
													: URL.createObjectURL(companyDetails.logo)
											}
											alt="Company Logo"
											width={128}
											height={128}
											className="object-cover cursor-pointer"
											onClick={() =>
												document.getElementById("logo-upload")?.click()
											}
										/>
									) : (
										<Camera
											className="w-6 h-6 text-gray-400 cursor-pointer"
											onClick={() =>
												document.getElementById("logo-upload")?.click()
											}
										/>
									)}
								</div>
							</div>
						</div>

						{/* Form Fields */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div>
								<label className="text-sm font-medium text-gray-700">
									Company Name
								</label>
								<Input
									placeholder="Company name"
									value={companyDetails.companyName}
									disabled
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Phone Number
								</label>
								<Input
									placeholder="Enter phone number"
									value={companyDetails.phone}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											phone: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Email
								</label>
								<Input
									placeholder="Company email"
									value={companyDetails.email}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											email: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Website URL
								</label>
								<Input
									placeholder="https://example.com"
									value={companyDetails.website}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											website: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									City
								</label>
								<Input
									placeholder="Enter city"
									value={companyDetails.city}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											city: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									State
								</label>
								<Input
									placeholder="Enter state"
									value={companyDetails.state}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											state: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Zip Code
								</label>
								<Input
									placeholder="Enter zip code"
									value={companyDetails.zipCode}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											zipCode: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Company Type
								</label>
								<Select
									value={companyDetails.companyType}
									onValueChange={(value) =>
										setCompanyDetails({ ...companyDetails, companyType: value })
									}>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="Select Company Type" />
									</SelectTrigger>
									<SelectContent>
										{companyTypes.map((type) => (
											<SelectItem key={type} value={type}>
												{type}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Number of Employees
								</label>
								<Input
									placeholder="Enter number of employees"
									value={companyDetails.employeesCount}
									type="number"
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											employeesCount: e.target.value,
										})
									}
								/>
							</div>

							<div>
								<label className="text-sm font-medium text-gray-700">
									Branch
								</label>
								<Input
									placeholder="Enter branch"
									type="number"
									value={branchCount || ""}
									onChange={handleBranchCountChange}
								/>
							</div>

							<div className="col-span-1 md:col-span-2">
								<label className="text-sm font-medium text-gray-700">
									Address
								</label>
								<Textarea
									placeholder="Enter company address"
									value={companyDetails.address}
									onChange={(e) =>
										setCompanyDetails({
											...companyDetails,
											address: e.target.value,
										})
									}
								/>
							</div>

							{/* Upload Documents Section */}
							<div className="col-span-1 md:col-span-2">
								<label className="text-sm font-medium text-gray-700">
									Upload Documents
								</label>
								<div className="border border-gray-300 p-4 rounded-md">
									<input
										type="file"
										multiple
										className="hidden"
										id="document-upload"
										accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
										onChange={(event) => {
											const files = event.target.files;
											if (files) {
												setUploadedDocuments((prev) => [
													...prev,
													...Array.from(files),
												]);
											}
										}}
									/>
									<div className="flex justify-between items-center">
										<span className="text-gray-500 text-sm">
											Upload company-related documents (PDF, DOCX, XLS, etc.)
										</span>
										<Button
											size="sm"
											onClick={() =>
												document.getElementById("document-upload")?.click()
											}
											className="bg-indigo-600 hover:bg-indigo-700 text-white cursor cursor-pointer">
											Upload
										</Button>
									</div>
									<ul className="mt-3">
										{uploadedDocuments.map((doc, index) => (
											<li
												key={index}
												onClick={() =>
													setUploadedDocuments((prev) =>
														prev.filter((_, i) => i !== index)
													)
												}>
												{doc.name}
												<button
													className="text-red-500 cursor cursor-pointer"
													onClick={() => removeDocument(index)}>
													Remove
												</button>
											</li>
										))}
									</ul>
								</div>
							</div>
						</div>

						<Button
							type="submit"
							onClick={() => setStep(2)}
							className="w-36 mx-auto flex  cursor cursor-pointer
							 mt-8 bg-indigo-600 hover:bg-indigo-700">
							Next
						</Button>
					</Card>
				) : (
					<Card className="max-w-4xl mx-auto p-6">
						<h1 className="text-2xl font-semibold text-indigo-600 mb-6">
							Add New Business Zone
						</h1>

						<div className="mb-8">
							<h2 className="text-lg font-medium mb-4">Instruction</h2>
							<p className="text-gray-600 mb-4">
								Create and connect dots in a specific area in the map to add a
								new business zone
							</p>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="flex items-start gap-3">
									<div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm flex-shrink-0">
										1
									</div>
									<p className="text-gray-600">
										Use this "Hand tool" to find your target zone.
									</p>
								</div>

								<div className="flex items-start gap-3">
									<div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm flex-shrink-0">
										2
									</div>
									<p className="text-gray-600">
										Use this "shape tool" to point out the areas and connect the
										dots. Minimum 3 points/dots are required.
									</p>
								</div>
							</div>
						</div>

						<div className="flex flex-col gap-6 mb-8">
							<div className="space-y-2">
								<label className="text-sm font-medium">
									Add Company Location (Default)
								</label>
								<Input
									placeholder="Type here Company Location"
									value={selectedLocation}
									onChange={(e) => setSelectedLocation(e.target.value)} // Allow manual editing
								/>

								{/* Pass a callback to update the input field */}
								<LocationDisplay
									locations={selectedCoordinates}
									onLocationUpdate={handleLocationUpdate}
								/>
							</div>
							{branchLocations.map((location, index) => (
								<div className="space-y-2" key={index}>
									<label className="text-sm font-medium">
										Branch Location {index + 1}
									</label>
									<Input
										placeholder="Branch Location"
										value={location}
										readOnly
									/>

									{/* ✅ Display Branch Location Address */}
									<LocationDisplay
										locations={branchCoordinates[index]}
										onLocationUpdate={(loc) => {
											handleBranchLocationUpdate(index, loc);
										}}
									/>
								</div>
							))}
						</div>

						{/* Map Component */}
						<div className="w-full h-[400px] bg-gray-100 rounded-lg mb-6">
							<GoogleMapComponent onShapeComplete={handleShapeComplete} />
						</div>

						<div className="flex justify-end gap-4">
							<Button variant="outline" onClick={() => setStep(1)}>
								Reset
							</Button>
							<Button
								className="bg-indigo-600 hover:bg-indigo-700"
								disabled={isSubmitting}
								onClick={(e) => {
									e.preventDefault();
									handleSubmit(
										e as unknown as React.FormEvent<HTMLFormElement>
									);
								}}>
								{isSubmitting ? "Saving..." : "Submit"}
							</Button>
						</div>
					</Card>
				)}
			</form>
		</div>
	);
}
