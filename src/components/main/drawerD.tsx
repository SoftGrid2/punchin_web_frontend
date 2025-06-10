// app/components/ui/drawerD.tsx
"use client";

import * as React from "react";
import {
	X,
	Eye,
	EyeOff,
	User,
	Mail,
	Phone,
	Clock,
	MapPin,
	Shield,
	Lock,
	Check,
	UploadCloud,
	Building2,
	MapIcon,
	ChevronDown,
	Locate,
	LucideSend,
	GlobeLock,
} from "lucide-react";

import { Button } from "./button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./drawer";
import { Input } from "./input";
import { useState } from "react";
import {
	createUser,
	getCompanyLocations,
	getCompanyProfile,
} from "../../../utils/api";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from "./select";
import { useUserStore } from "utils/store/useAuthStore";
import { useEffect } from "react";
import Image from "next/image";
import { getUserFromCookie } from "utils/helper/getUserFromCookie";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

interface DrawerDemoProps {
	locations?: string[];
	onClose: () => void;
}

type LocationType = {
	address: string;
	coordinates: { lat: number; lng: number }[];
};

export function DrawerDemo({ locations = [], onClose }: DrawerDemoProps) {
	const [formData, setFormData] = React.useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
		role: "",
		phoneNo: "",
		address: "",
		companyName: "",
		startTime: "",
		endTime: "",
		noofLeaves: "",
		department: "",
		location: "",
		profileImage: null as File | null,
		documents: [] as File[],
	});
	const [companyName, setCompanyName] = React.useState<string | undefined>(
		undefined
	);
	const [submitError, setSubmitError] = React.useState<string>("");
	const [passwordError, setPasswordError] = React.useState<string>("");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const companyId = useUserStore((state) => state.companyId);
	useEffect(() => {
		const user = getUserFromCookie();
		if (user && user.companyId) {
			useUserStore.getState().setUser(user);
			setCompanyName(user.companyName);
		}
	}, []);

	const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
	const [fetchedLocations, setFetchedLocations] = React.useState<
		LocationType[]
	>([]);

	useEffect(() => {
		if (!companyId) {
			return;
		}
		const fetchLocations = async () => {
			try {
				const companyData = await getCompanyProfile(companyId);
				if (!companyData || !Array.isArray(companyData.locations)) {
					console.error("❌ No locations found in company data.");
					setFetchedLocations([]);
					return;
				}

				const enrichedLocations = await Promise.all(
					companyData.locations.map(async (loc: any) => {
						const coord = loc.coordinates?.[0];
						if (!coord?.lat || !coord?.lng) {
							return {
								address: "(No coordinates)",
								coordinates: loc.coordinates,
							};
						}

						try {
							const res = await fetch(
								`https://nominatim.openstreetmap.org/reverse?format=json&lat=${coord.lat}&lon=${coord.lng}&zoom=14&addressdetails=1`,
								{ headers: { "User-Agent": "PunchIn/1.0" } }
							);
							const data = await res.json();
							return {
								address: data.display_name || `(${coord.lat}, ${coord.lng})`,
								coordinates: loc.coordinates,
							};
						} catch (err) {
							console.warn("⚠️ Reverse geocoding failed:", err);
							return {
								address: `(${coord.lat}, ${coord.lng})`,
								coordinates: loc.coordinates,
							};
						}
					})
				);

				setFetchedLocations(enrichedLocations);
			} catch (err) {
				console.error("❌ Error fetching company profile or locations:", err);
				setFetchedLocations([]);
			}
		};

		fetchLocations();
	}, [companyId]);

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	// Handle Input Changes
	const handleChange = (e: {
		target: { name: string; value: string; type: string };
	}) => {
		const { name, value, type } = e.target;
		const formattedValue = type === "time" ? value.slice(0, 5) : value;
		setFormData((prev) => ({ ...prev, [name]: formattedValue }));
	};
	const timeOptions = [];

	triggerRefresh();

	for (let hour = 0; hour < 24; hour++) {
		for (let minutes = 0; minutes < 60; minutes += 30) {
			const ampm = hour >= 12 ? "PM" : "AM";
			const displayHour = hour % 12 === 0 ? 12 : hour % 12;
			const displayMinutes = minutes === 0 ? "00" : minutes;
			const timeLabel = `${displayHour}:${displayMinutes} ${ampm}`;
			timeOptions.push(timeLabel);
		}
	}

	// Handle File Upload
	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			setFormData((prev) => ({ ...prev, profileImage: file }));
			const url = URL.createObjectURL(file);
			setPreviewUrl(url);
		}
	};

	// Handle Form Submission
	const handleSubmit = async (e: { preventDefault: () => void }) => {
		e.preventDefault();

		if (formData.password !== formData.confirmPassword) {
			setPasswordError("Passwords do not match");
			return;
		}

		const formPayload = new FormData();
		if (formData.profileImage) {
			formPayload.append("profileImage", formData.profileImage);
		}
		formPayload.append("name", formData.name);
		formPayload.append("email", formData.email);
		formPayload.append("password", formData.password);
		formPayload.append("phoneNo", formData.phoneNo);
		formPayload.append("address", formData.address);
		formPayload.append("companyName", formData.companyName);
		formPayload.append("startTime", formData.startTime || "");
		formPayload.append("endTime", formData.endTime || "");
		formPayload.append("noofLeaves", formData.noofLeaves);
		formPayload.append("department", formData.department);
		formPayload.append("locationIndex", formData.location);

		const passwordRegex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
		if (!passwordRegex.test(formData.password)) {
			setPasswordError(
				"Password must be at least 6 characters and include uppercase, lowercase, number, and special character."
			);
			return;
		} else {
			setPasswordError("");
		}

		try {
			const result = await createUser(formPayload, companyId);
			setFormData({
				name: "",
				email: "",
				password: "",
				confirmPassword: "",
				role: "",
				phoneNo: "",
				address: "",
				companyName: "",
				startTime: "",
				endTime: "",
				noofLeaves: "",
				department: "",
				location: "",
				profileImage: null,
				documents: [],
			});
			setPreviewUrl(null);
			onClose();
		} catch (error: any) {
			console.error("Error creating user:", error);
			setSubmitError(error?.message || "Something went wrong.");
		}
		triggerRefresh();
	};

	// Filter out empty strings from locations to prevent invalid SelectItem values
	return (
		<Drawer direction="right">
			<DrawerTrigger asChild>
				<Button
					variant="outline"
					className="bg-indigo-600 text-white cursor cursor-pointer">
					Add New Employee
				</Button>
			</DrawerTrigger>
			<DrawerContent className="h-full w-full sm:max-w-md  border border-gray-300 p-0 rounded-none">
				<div className="flex flex-col h-full">
					{/* Header */}
					<div className="bg-indigo-600 text-white p-4 flex justify-between items-center">
						<h2 className="text-xl font-semibold">Add New Employee</h2>
						<DrawerClose className="rounded-full p-1 hover:bg-indigo-700">
							<X className="h-6 w-6" />
						</DrawerClose>
					</div>

					{/* Form Content */}
					<form
						onSubmit={handleSubmit}
						className={`space-y-4  overflow-auto border rounded p-4 ${
							submitError ? "border-red-500" : "border-gray-300"
						}`}>
						{/* Profile Image Upload */}
						<div className="flex justify-center">
							<label className="cursor-pointer">
								<input
									type="file"
									accept="image/*"
									className="hidden"
									onChange={handleFileChange}
								/>
								<div className="h-36 w-36 bg-indigo-100 border-4 border-indigo-100 rounded-full overflow-hidden flex items-center justify-center">
									{previewUrl ? (
										<Image
											src={previewUrl}
											alt="Profile Preview"
											className="h-full w-full object-cover"
										/>
									) : (
										<UploadCloud className="h-12 w-12 text-indigo-600" />
									)}
								</div>
							</label>
						</div>
						{/* Name */}
						<div className="space-y-2 mt-16">
							<label className="flex items-center gap-2 font-medium">
								<User className="h-5 w-5 text-gray-700" /> Employee Name
							</label>
							<Input
								name="name"
								placeholder="Enter Employee Name"
								value={formData.name}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>
						{/* Email */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Mail className="h-5 w-5 text-gray-700" /> Employee Email
							</label>
							<Input
								name="email"
								type="email"
								placeholder="Enter Employee Email"
								value={formData.email}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>
						{/* Phone Number */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Phone className="h-5 w-5 text-gray-700" /> Phone Number
							</label>
							<Input
								name="phoneNo"
								placeholder="Enter Phone Number"
								value={formData.phoneNo}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>
						{/* Address */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<MapPin className="h-5 w-5 text-gray-700" /> Employee Address
							</label>
							<Input
								name="address"
								placeholder="Enter Address"
								value={formData.address}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>
						{/* Company Name */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Shield className="h-5 w-5 text-gray-700" /> Company Name
							</label>
							<Input
								name="companyName"
								placeholder="Enter Company Name"
								value={companyName}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
								disabled
							/>
						</div>
						{/* Department */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Building2 className="h-5 w-5 text-gray-700" /> Department
							</label>
							<Input
								name="department"
								placeholder="Enter Department Name"
								value={formData.department}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>
						{/* Working Hours */}
						<div className="flex flex-col sm:flex-row gap-6">
							{/* Start Time */}
							<div className="flex-1 relative">
								<label className="block text-sm font-medium text-gray-700 mb-1">
									Start Time
								</label>
								<div className="relative">
									<select
										value={formData.startTime}
										onChange={(e) =>
											setFormData({ ...formData, startTime: e.target.value })
										}
										className="appearance-none w-full border border-gray-300 rounded-lg px-2 pr-10 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500">
										{timeOptions.map((time) => (
											<option key={time} value={time}>
												{time}
											</option>
										))}
									</select>
									{/* Custom dropdown arrow */}
									<span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs pointer-events-none">
										<ChevronDown className="h-3 w-3" />
									</span>
								</div>
							</div>

							{/* End Time */}
							<div className="flex-1 relative">
								<label className="block text-sm font-medium text-gray-700 mb-1">
									End Time
								</label>
								<div className="relative">
									<select
										value={formData.endTime}
										onChange={(e) =>
											setFormData({ ...formData, endTime: e.target.value })
										}
										className="appearance-none w-full border border-gray-300 rounded-lg px-2 pr-10 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500">
										{timeOptions.map((time) => (
											<option key={time} value={time}>
												{time}
											</option>
										))}
									</select>
									{/* Custom dropdown arrow */}
									<span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs pointer-events-none">
										<ChevronDown className="h-3 w-3" />
									</span>
								</div>
							</div>
						</div>

						{/* Number of Leaves */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<LucideSend className="h-5 w-5 text-gray-700" /> Number of
								Leaves
							</label>
							<Input
								name="noofLeaves"
								placeholder="Enter Number of Leaves"
								type="number"
								value={formData.noofLeaves}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>

						{/* Location */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Locate className="h-5 w-5 text-gray-700" />
								Select Location
							</label>
							<Select
								value={formData.location}
								onValueChange={(value) =>
									setFormData({ ...formData, location: value })
								}>
								<SelectTrigger className="w-full focus:outline-none focus:ring-1 focus:ring-indigo-500">
									<SelectValue placeholder="Select a location" />
								</SelectTrigger>

								<SelectContent>
									{fetchedLocations.map((locationObj, index) => (
										<SelectItem key={index} value={locationObj.address}>
											{locationObj.address}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>

						{/* Password */}
						<div className="relative">
							<label className="flex items-center gap-2 font-medium mb-1">
								<GlobeLock className="h-5 w-5 text-gray-700" />
								Password
							</label>
							<Input
								type={showPassword ? "text" : "password"}
								className={`w-full pr-10 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
									passwordError ? "border-red-500" : "border-gray-300"
								}`}
								value={formData.password}
								onChange={(e) =>
									setFormData({ ...formData, password: e.target.value })
								}
							/>
							<span
								className="absolute top-[38px] right-3 cursor-pointer"
								onClick={() => setShowPassword(!showPassword)}>
								{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
							</span>
						</div>

						<div className="relative mt-4">
							<label className="flex items-center gap-2 font-medium mb-1">
								<GlobeLock className="h-5 w-5 text-gray-700" />
								Confirm Password
							</label>
							<input
								type={showConfirmPassword ? "text" : "password"}
								className={`w-full pr-10 p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
									passwordError ? "border-red-500" : "border-gray-300"
								}`}
								value={formData.confirmPassword}
								onChange={(e) =>
									setFormData({
										...formData,
										confirmPassword: e.target.value,
									})
								}
							/>
							<span
								className="absolute top-[38px] right-3 cursor-pointer"
								onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
								{showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
							</span>
							{passwordError && (
								<p className="text-red-500 text-sm mt-1">{passwordError}</p>
							)}
						</div>

						{/* Submit Button */}
						<Button
							type="submit"
							className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
							Save
						</Button>
					</form>
					{submitError && (
						<p className="text-red-600 font-medium mb-4">{submitError}</p>
					)}
				</div>
			</DrawerContent>
		</Drawer>
	);
}
