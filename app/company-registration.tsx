"use client";

import { useCallback, useState, useEffect } from "react";
import { Camera, ChevronLeft, Upload } from "lucide-react";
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
import {
	companyProfile,
	saveCompanyLocation,
	getCompanyProfile,
	updatedCompanyProfile,
} from "utils/api";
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

type CompanyLocationType = {
	coordinates: google.maps.LatLngLiteral[];
	address: string;
};
export default function CompanyRegistration() {
	const searchParams = useSearchParams();
	const router = useRouter();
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
		locations: [] as CompanyLocationType[],
	});
	const [branchCount, setBranchCount] = useState<number>(0);
	const userIdFromURL = searchParams.get("id") || "";
	const roleFromURL = searchParams.get("role") || "";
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
		setSelectedLocation(locationName);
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

		try {
			const token = Cookies.get("token");
			if (!token) {
				console.error("❌ No authentication token found.");
				return;
			}

			const response = await companyProfile(
				logoFile,
				updatedCompanyDetails.documents || null,
				updatedCompanyDetails
			);

			if (!response) {
				console.error("❌ Profile submission failed.");
				return;
			}

			setStep(2); // Go to next step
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

			// Step 1: Get existing company profile
			const existingProfile = await getCompanyProfile(companyDetails.companyId);
			if (!existingProfile || !existingProfile.companyId) {
				console.error("❌ Failed to fetch existing company profile.");
				setIsSubmitting(false);
				return false;
			}

			// Step 2: Save updated locations
			const locationSaveResponse = await saveCompanyLocation(
				companyDetails.companyId,
				companyDetails.locations // New locations array
			);

			if (!locationSaveResponse) {
				console.error("❌ Failed to save company location.");
				setIsSubmitting(false);
				return false;
			}

			// Step 3: Merge updated data into profile
			const updatedProfileData = {
				...existingProfile,
				...companyDetails, // Merge updated fields
				companyIdFromURL, // Ensure URL ID is passed
				locations: companyDetails.locations, // Updated locations
			};

			// Step 4: Submit updated profile
			const response = await updatedCompanyProfile(
				companyDetails.companyId,
				updatedProfileData
			);

			if (
				!response ||
				!response.profile ||
				typeof response.profile.companyId !== "string"
			) {
				console.error(
					"❌ Invalid or missing company profile in response:",
					response
				);
				setIsSubmitting(false);
				return false;
			}

			// Step 5: Redirect to success page
			const companyId = response.profile.companyId;
			const companyName =
				response.profile.companyName || companyDetails.companyName || "Company";

			const successUrl = `/success?companyId=${encodeURIComponent(
				companyId
			)}&companyName=${encodeURIComponent(companyName)}`;
			router.push(successUrl);

			return true;
		} catch (error) {
			console.error("❌ Error during profile update:", error);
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
			if (typeof setIsDrawing === "function") setIsDrawing(false);

			const geocoder = new google.maps.Geocoder();
			geocoder.geocode(
				{ location: coordinates[0] },
				async (results, status) => {
					if (status === "OK" && results && results.length > 0) {
						const locationName = results[0].formatted_address;

						const locationPayload = {
							coordinates, // google.maps.LatLngLiteral[]
							address: locationName,
						};

						// Save to backend
						const result = await saveCompanyLocation(
							companyDetails.companyId,
							[locationPayload] // pass as an array of shape objects
						);

						if (!result) {
							console.error("❌ Location save failed");
							return false;
						}

						// Update frontend state
						setCompanyDetails((prev) => ({
							...prev,
							locations: [...(prev.locations || []), locationPayload],
						}));

						if (!selectedCoordinates.length) {
							setSelectedCoordinates(coordinates);
							setSelectedLocation(locationName);
						} else {
							const branchIndex = branchLocations.findIndex(
								(loc) => loc === ""
							);
							if (branchIndex !== -1) {
								setBranchCoordinates((prev) => {
									const updated = [...prev];
									updated[branchIndex] = coordinates;
									return updated;
								});

								setBranchLocations((prev) => {
									const updated = [...prev];
									updated[branchIndex] = locationName;
									return updated;
								});
							}
						}

						setIsDrawing(false);
					} else {
						console.error("❌ Geocoding failed:", status);
					}
				}
			);

			return true;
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

	const fetchCityState = async (pincode: string) => {
		try {
			const res = await fetch(
				`https://api.postalpincode.in/pincode/${pincode}`
			);
			const data = await res.json();

			if (data[0].Status === "Success" && data[0].PostOffice.length > 0) {
				const place = data[0].PostOffice[0];
				return {
					city: place.District,
					state: place.State,
				};
			} else {
				throw new Error("No location found");
			}
		} catch (err) {
			console.error("Error fetching city/state:", err);
			return { city: "", state: "" };
		}
	};

	useEffect(() => {
		if (companyIdFromURL) {
			setCompanyDetails((prev) => ({
				...prev,
				companyId: companyIdFromURL,
			}));
		}

		if (companyNameFromURL) {
			// Decode URI component in case of spaces or special characters
			const decodedCompanyName = decodeURIComponent(companyNameFromURL);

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
			<div className="mb-4 ml-4">
				<button
					onClick={() => {
						const id = userIdFromURL;
						const companyId = companyIdFromURL;
						const companyName = companyNameFromURL;
						const role = roleFromURL;
						router.push(
							`/dashboard?id=${id}&companyId=${companyId}&companyName=${encodeURIComponent(
								companyName ?? ""
							)}&role=${encodeURIComponent(role ?? "")}`
						);
					}}
					className="inline-flex items-center px-4 py-2 cursor cursor-pointer mt-4 text-indigo-600 hover:text-indigo-700 transition transition-all  rounded-md ">
					<ChevronLeft/>Back
				</button>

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
			</div>

			{step === 1 ? (
				<Card className="max-w-4xl mx-auto p-6 ">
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
							<label className="text-sm font-medium text-gray-700">Email</label>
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
							<label className="text-sm font-medium text-gray-700">City</label>
							<Input
								placeholder="Enter city"
								value={companyDetails.city}
								onChange={(e) =>
									setCompanyDetails({ ...companyDetails, city: e.target.value })
								}
							/>
						</div>

						<div>
							<label className="text-sm font-medium text-gray-700">State</label>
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
								Pin Code
							</label>
							<Input
								placeholder="Enter pincode"
								value={companyDetails.zipCode}
								onChange={async (e) => {
									const zip = e.target.value;
									setCompanyDetails({ ...companyDetails, zipCode: zip });

									if (zip.length === 6) {
										const { city, state } = await fetchCityState(zip);
										setCompanyDetails((prev) => ({
											...prev,
											city,
											state,
										}));
									}
								}}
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
										className="bg-indigo-600 hover:bg-indigo-700 text-white">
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
												className="text-red-500"
												onClick={() => removeDocument(index)}>
												Remove
											</button>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>

					<form onSubmit={handleSubmit}>
						<Button
							type="submit"
							className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700">
							Next
						</Button>
					</form>
				</Card>
			) : (
				<Card className="max-w-4xl  mx-auto p-6">
					<h1 className="text-2xl font-semibold text-indigo-600 mb-6">
						Add New Business Zone
					</h1>

					<div className="mb-8">
						<h2 className="text-lg font-medium mb-4">Instruction</h2>
						<p className="text-gray-600 mb-4">
							Create and connect dots in a specific area in the map to add a new
							business zone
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
						<GoogleMapComponent
							onShapeComplete={handleShapeComplete}
							selectedBranchCount={branchCount}
						/>{" "}
					</div>

					<div className="flex justify-end gap-4">
						<Button variant="outline" onClick={() => setStep(1)}>
							Reset Profile
						</Button>
						<Button
							className="bg-indigo-600 hover:bg-indigo-700"
							disabled={isSubmitting}
							onClick={handleLocationSubmit}>
							{isSubmitting ? "Saving..." : "Submit"}
						</Button>
					</div>
				</Card>
			)}
		</div>
	);
}
function setBranchCount(count: number) {
	throw new Error("Function not implemented.");
}

function setIsDrawing(arg0: boolean) {
	throw new Error("Function not implemented.");
}
