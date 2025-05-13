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
} from "lucide-react";

import { Button } from "./button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./drawer";
import { Input } from "./input";
import { createUser, getCompanyLocations } from "../../../utils/api";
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

interface DrawerDemoProps {
	locations?: string[];
}

export function DrawerDemo({ locations = [] }: DrawerDemoProps) {
	const [showPassword, setShowPassword] = React.useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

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
	const [companyName, setCompanyName] = React.useState<string | undefined>(undefined);
	const companyId = useUserStore((state) => state.companyId);
	useEffect(() => {
		const user = getUserFromCookie();
		if (user && user.companyId) {
			useUserStore.getState().setUser(user);
			setCompanyName(user.companyName);
		}
	}, []);

	const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
	const [fetchedLocations, setFetchedLocations] = React.useState<string[]>([]);

	useEffect(() => {
		if (!companyId) {
			console.log("Current companyId:", companyId);
			return;
		}
		const fetchLocations = async () => {
			try {
				console.log("Fetching company locations...");
				const rawLocations = await getCompanyLocations(companyId);
				console.log("Raw locations received:", rawLocations);

				const points = rawLocations
					.map((loc: any) => JSON.parse(loc.locations))
					.flat();
				console.log("Parsed location points:", points);

				const addresses = await Promise.all(
					points.map(async (point: any, index: number) => {
						console.log(`Fetching address for point #${index + 1}:`, point);
						try {
							const res = await fetch(
								`https://nominatim.openstreetmap.org/reverse?format=json&lat=${point.lat}&lon=${point.lng}&zoom=14&addressdetails=1`,
								{ headers: { "User-Agent": "YourAppName/1.0" } }
							);
							const data = await res.json();
							console.log(
								`Fetched address for (${point.lat}, ${point.lng}):`,
								data.display_name
							);
							return data.display_name || `(${point.lat}, ${point.lng})`;
						} catch (error) {
							console.warn(
								`Failed to fetch address for (${point.lat}, ${point.lng}):`,
								error
							);
							return `(${point.lat}, ${point.lng})`;
						}
					})
				);

				console.log("Final addresses list:", addresses);
				setFetchedLocations(addresses);
			} catch (err) {
				console.error("Error loading locations:", err);
				setFetchedLocations([]);
			}
		};

		fetchLocations();
	}, [companyId]);

	// Handle Input Changes
	const handleChange = (e: {
		target: { name: string; value: string; type: string };
	}) => {
		const { name, value, type } = e.target;
		const formattedValue = type === "time" ? value.slice(0, 5) : value;
		setFormData((prev) => ({ ...prev, [name]: formattedValue }));
	};

	const timeOptions = Array.from({ length: 24 * 4 }, (_, i) => {
		const hour = String(Math.floor(i / 4)).padStart(2, "0");
		const minute = String((i % 4) * 15).padStart(2, "0");
		return `${hour}:${minute}`;
	});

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
			alert("Passwords do not match!");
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
		formPayload.append("startTime", formData.startTime);
		formPayload.append("endTime", formData.endTime);
		formPayload.append("noofLeaves", formData.noofLeaves);
		formPayload.append("department", formData.department);
		formPayload.append("location", formData.location);

		if (formData.profileImage) {
			formPayload.append("profileImage", formData.profileImage);
		}

		const passwordRegex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
		if (!passwordRegex.test(formData.password)) {
			alert(
				"Password must be at least 6 characters long and include one uppercase letter, one lowercase letter, one number, and one special character."
			);
			return;
		}

		try {
			const result = await createUser(formPayload, companyId);
			console.log("📌 API Response:", result);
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
		} catch (error) {
			console.error("Error creating user:", error);
			alert("Failed to create user. Please try again.");
		}
	};

	// Filter out empty strings from locations to prevent invalid SelectItem values
	console.log("Rendering with fetchedLocations:", fetchedLocations);
	return (
		<Drawer direction="right">
			<DrawerTrigger asChild>
				<Button variant="outline" className="bg-indigo-600 text-white">
					Add New Employee
				</Button>
			</DrawerTrigger>
			<DrawerContent className="h-full w-full sm:max-w-md p-0 rounded-none">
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
						className="flex-1 overflow-auto p-6 space-y-6">
						{/* Profile Image Upload */}
						<div className="flex justify-center">
							<label className="cursor-pointer">
								<input
									type="file"
									accept="image/*"
									className="hidden"
									onChange={handleFileChange}
								/>
								<div className="h-24 w-24 bg-indigo-100 border-4 border-indigo-100 rounded-full overflow-hidden flex items-center justify-center">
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
						<div className="space-y-2">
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
										className="appearance-none w-full border border-gray-300 rounded-lg px-2 pr-10 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
										{timeOptions.map((time) => (
											<option key={time} value={time}>
												{time}
											</option>
										))}
									</select>
									{/* Custom dropdown arrow */}
									<span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
										<ChevronDown className="h-4 w-4" />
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
										className="appearance-none w-full border border-gray-300 rounded-lg px-2 pr-10 py-2 text-gray-700 bg-white  focus:outline-none focus:ring-2 focus:ring-indigo-500">
										{timeOptions.map((time) => (
											<option key={time} value={time}>
												{time}
											</option>
										))}
									</select>
									{/* Custom dropdown arrow */}
									<span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
										<ChevronDown className="h-4 w-4" />
									</span>
								</div>
							</div>
						</div>

						{/* Number of Leaves */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Check className="h-5 w-5 text-gray-700" /> Number of Leaves
							</label>
							<Input
								name="noofLeaves"
								type="number"
								value={formData.noofLeaves}
								onChange={handleChange}
								className="focus-within:ring-2 focus-within:ring-indigo-500"
							/>
						</div>

						{/* Location */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								Select Location
							</label>
							<Select
								value={formData.location}
								onValueChange={(value) =>
									setFormData({ ...formData, location: value })
								}>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Select a location" />
								</SelectTrigger>

								<SelectContent>
									{fetchedLocations
										.filter((location) => location && location.trim() !== "")
										.map((location, index) => (
											<SelectItem key={index} value={location}>
												{location}
											</SelectItem>
										))}
								</SelectContent>
							</Select>
						</div>
						{/* Password */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Lock className="h-5 w-5 text-gray-700" /> Password
							</label>
							<div className="relative">
								<Input
									name="password"
									type={showPassword ? "text" : "password"}
									placeholder="Abc@123"
									value={formData.password}
									onChange={handleChange}
									className="focus-within:ring-2 focus-within:ring-indigo-500 pr-10"
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute inset-y-0 right-3 flex items-center">
									{showPassword ? (
										<EyeOff className="h-5 w-5 text-gray-600" />
									) : (
										<Eye className="h-5 w-5 text-gray-600" />
									)}
								</button>
							</div>
						</div>
						{/* Confirm Password */}
						<div className="space-y-2">
							<label className="flex items-center gap-2 font-medium">
								<Lock className="h-5 w-5 text-gray-700" /> Confirm Password
							</label>
							<div className="relative">
								<Input
									name="confirmPassword"
									type={showConfirmPassword ? "text" : "password"}
									placeholder="Confirm Password"
									value={formData.confirmPassword}
									onChange={handleChange}
									className="focus-within:ring-2 focus-within:ring-indigo-500 pr-10"
								/>
								<button
									type="button"
									onClick={() => setShowConfirmPassword(!showConfirmPassword)}
									className="absolute inset-y-0 right-3 flex items-center">
									{showConfirmPassword ? (
										<EyeOff className="h-5 w-5 text-gray-600" />
									) : (
										<Eye className="h-5 w-5 text-gray-600" />
									)}
								</button>
							</div>
						</div>
						{/* Submit Button */}
						<Button
							type="submit"
							className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
							Save
						</Button>
					</form>
				</div>
			</DrawerContent>
		</Drawer>
	);
}
