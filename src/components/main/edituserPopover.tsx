import React, { useEffect, useState } from "react";
import { getCompanyProfile, updateUser } from "utils/api";
import { Button } from "./button";
import { Input } from "./input";
import { Locate, X } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./select";
import { toast } from "react-toastify";

interface User {
	id: string;
	name: string;
	email: string;
	department: string;
	address?: string;
	phoneNo?: string;
	startTime?: string;
	endTime?: string;
	noofLeaves?: number;
	locationIndex?: number;
	profileImage?: string;
	role: string;
	createdAt: string;
	status?: string;
}

interface EditUserPopoverProps {
	isOpen: boolean;
	onClose: () => void;
	employee: User;
	companyId: string;
	onUpdate: (updatedUser: User) => void;
}

type LocationType = {
	address: string;
	coordinates: { lat: number; lng: number }[];
};

export function EditUserPopover({
	isOpen,
	onClose,
	employee,
	companyId,
	onUpdate,
}: EditUserPopoverProps) {
	const [formData, setFormData] = useState({
		name: employee.name,
		email: employee.email,
		department: employee.department,
		address: employee.address || "",
		phoneNo: employee.phoneNo || "",
		startTime: employee.startTime || "",
		endTime: employee.endTime || "",
		noofLeaves: employee.noofLeaves?.toString() || "",
		locationIndex: employee.locationIndex?.toString() || "",
		password: "",
	});
	const [profileImage, setProfileImage] = useState<File | undefined>(undefined);
	const [error, setError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [fetchedLocations, setFetchedLocations] = React.useState<
		LocationType[]
	>([]);
	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setProfileImage(e.target.files[0]);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setError(null);

		try {
			const updatedData = {
				userId: employee.id,
				name: formData.name,
				email: formData.email,
				department: formData.department,
				address: formData.address,
				phoneNo: formData.phoneNo,
				startTime: formData.startTime,
				endTime: formData.endTime,
				noofLeaves: formData.noofLeaves
					? parseInt(formData.noofLeaves)
					: undefined,
				locationIndex: formData.locationIndex
					? parseInt(formData.locationIndex)
					: undefined,
				password: formData.password || undefined,
			};

			const response = await updateUser(companyId, updatedData, profileImage);
			onUpdate(response.user);
			toast.success("User updated successfully");
			onClose();
		} catch (err) {
			if (err instanceof Error) {
				setError(err.message);
				toast.error(err.message);
			} else {
				setError("Failed to update user");
				toast.error("Failed to update user");
			}
		} finally {
			setIsSubmitting(false);
		}
	};

	useEffect(() => {
		const fetchLocations = async () => {
			try {
				const companyProfile = await getCompanyProfile(companyId);
				setFetchedLocations(companyProfile.locations || []);
			} catch (error) {
				console.error("Failed to fetch locations:", error);
			}
		};

		fetchLocations();
	}, [companyId]);

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
			<div className="bg-white  shadow-2xl w-full max-w-4xl relative max-h-[90vh] ">
				{/* Header */}
				<div className="bg-indigo-600 text-white px-6 py-4  flex items-center justify-between">
					<h2 className="text-lg md:text-xl font-semibold">Edit Employee</h2>
					<button
						onClick={onClose}
						aria-label="Close"
						className="text-white hover:text-gray-200 transition cursor cursor-pointer">
						<X className="h-6 w-6" />
					</button>
				</div>

				{/* Body */}
				<div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
					{error && <div className="text-red-500 text-sm">{error}</div>}

					<form
						onSubmit={handleSubmit}
						className="space-y-4 cursor cursor-pointer">
						<div>
							<label htmlFor="name">Name</label>
							<input
								id="name"
								name="name"
								value={formData.name}
								onChange={handleChange}
								required
								className="mt-1 block w-[98%] rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
							/>
						</div>

						<div>
							<label htmlFor="email">Email</label>
							<input
								id="email"
								name="email"
								type="email"
								value={formData.email}
								onChange={handleChange}
								required
								className="mt-1 block w-[98%] rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
							/>
						</div>

						<div>
							<label htmlFor="password">
								Password{" "}
								<span className="text-sm text-gray-400">
									(leave blank to keep unchanged)
								</span>
							</label>
							<input
								id="password"
								name="password"
								type="password"
								value={formData.password}
								onChange={handleChange}
								className="mt-1 block w-[98%] rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none "
							/>
						</div>

						<div>
							<label htmlFor="department">Department</label>
							<input
								id="department"
								name="department"
								value={formData.department}
								onChange={handleChange}
								required
								className="mt-1 block w-[98%] rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
							/>
						</div>

						<div>
							<label htmlFor="address">Address</label>
							<input
								id="address"
								name="address"
								value={formData.address}
								onChange={handleChange}
								className="mt-1 block w-[98%] rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
							/>
						</div>

						<div className="flex flex-wrap gap-4">
							<div className="w-full md:w-[48%]">
								<label htmlFor="phoneNo">Phone Number</label>
								<input
									id="phoneNo"
									name="phoneNo"
									value={formData.phoneNo}
									onChange={handleChange}
									className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
								/>
							</div>

							<div className="w-full md:w-[48%]">
								<label htmlFor="startTime">Start Time</label>
								<input
									id="startTime"
									name="startTime"
									type="time"
									value={formData.startTime}
									onChange={handleChange}
									className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
								/>
							</div>

							<div className="w-full md:w-[48%]">
								<label htmlFor="endTime">End Time</label>
								<input
									id="endTime"
									name="endTime"
									type="time"
									value={formData.endTime}
									onChange={handleChange}
									className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
								/>
							</div>

							<div className="w-full md:w-[48%]">
								<label htmlFor="noofLeaves">Number of Leaves</label>
								<input
									id="noofLeaves"
									name="noofLeaves"
									type="number"
									value={formData.noofLeaves}
									onChange={handleChange}
									className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm  focus:outline-none "
								/>
							</div>

							<div className="w-full md:w-[48%] space-y-2">
								<label className="flex items-center gap-2 font-medium text-sm text-gray-700">
									<Locate className="h-5 w-5 text-gray-700" />
									Select Location
								</label>

								<Select
									value={formData.locationIndex}
									onValueChange={(value) =>
										setFormData({ ...formData, locationIndex: value })
									}>
									<SelectTrigger className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm  focus:outline-none">
										<SelectValue placeholder="Select a location" />
									</SelectTrigger>
									<SelectContent>
										{fetchedLocations.map((locationObj, index) => (
											<SelectItem key={index} value={index.toString()}>
												{locationObj.address}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="w-full md:w-[48%]">
								<label htmlFor="profileImage">Profile Image</label>

								<input
									id="profileImage"
									name="profileImage"
									type="file"
									accept="image/*"
									onChange={handleFileChange}
									className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none "
								/>
								<span className="block text-xs text-gray-500 mt-2 ml-2">
									Max file size: 2MB
								</span>
							</div>
						</div>

						<div className="flex justify-end gap-3 pt-4">
							<button
								type="button"
								className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 cursor cursor-pointer transition-colors"
								onClick={onClose}
								disabled={isSubmitting}>
								Cancel
							</button>
							<button
								type="submit"
								className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 cursor cursor-pointer transition-colors"
								disabled={isSubmitting}>
								{isSubmitting ? "Updating..." : "Update"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
