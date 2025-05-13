"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { updateCompanyProfile } from "../../../utils/api";
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "./input";
import Image from "next/image";
import {
	getUserFromCookie,
	getTokenFromCookie,
} from "utils/helper/getUserFromCookie";

interface AdminData {
	name: string;
	email: string;
	phoneNo: string;
	address: string;
	profileImage: string;
}

interface EditAdminDialogProps {
	open: boolean;
	onClose: () => void;
	initialData: AdminData;
	adminId: string;
	onUpdate: (updatedAdmin: AdminData) => void;
}

export default function EditAdminDialog({
	open,
	onClose,
	initialData,
	adminId,
	onUpdate,
}: EditAdminDialogProps) {
	const [formData, setFormData] = useState<AdminData>(initialData);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [token, setToken] = useState<string | null>(null);
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [selectedFile, setSelectedFile] = useState<File | null>(null); // For handling the selected file

	useEffect(() => {
		setFormData(initialData);
	}, [initialData]);

	useEffect(() => {
		const user = getUserFromCookie();
		const authToken = getTokenFromCookie();

		if (user?.companyId && authToken) {
			setToken(authToken);
			setCompanyId(user.companyId);
		} else {
			console.warn("⚠️ Missing token or company ID.");
			setError("Authentication info is missing. Please log in again.");
		}
	}, []);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.id]: e.target.value });
	};

	// Handle Image Upload
	const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			setSelectedFile(file);
			// Optionally, you can preview the image before saving
			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({
					...prev,
					profileImage: reader.result as string, // Preview in base64 for immediate display
				}));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleSave = async () => {
		if (!token || !companyId) return;

		try {
			setLoading(true);
			setError(null);

			// Construct FormData object for sending multipart/form-data
			const formDataToSend = new FormData();
			formDataToSend.append("companyName", formData.name); // Assuming you want the company name as well

			// Add admins data (converting to JSON)
			formDataToSend.append(
				"admins",
				JSON.stringify([{ id: adminId, ...formData }])
			);

			// If an image was selected, append it to the formData as well
			if (selectedFile) {
				formDataToSend.append("profileImage", selectedFile); // Append the actual file object
			}

			// Update company profile with formDataToSend
			await updateCompanyProfile(companyId, formDataToSend, token);

			// Assuming onUpdate is a function that handles post-update logic
			onUpdate({ ...formData });
			onClose();
		} catch (err) {
			setError("Failed to update admin. Please try again.");
			console.error("Update Error:", err);
		} finally {
			setLoading(false);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
				<div className="bg-indigo-600 text-white p-4 flex justify-between items-center">
					<DialogTitle className="text-xl">Edit Admin Information</DialogTitle>
				</div>
				<div className="p-6 space-y-4">
					{["name", "email", "phoneNo", "address"].map((field) => (
						<div key={field} className="space-y-2">
							<label htmlFor={field} className="text-sm font-medium capitalize">
								{field}
							</label>
							<Input
								id={field}
								placeholder={field}
								value={formData[field as keyof AdminData]}
								onChange={handleChange}
							/>
						</div>
					))}

					<div className="space-y-2">
						<label className="text-sm font-medium">Profile Image</label>
						<div className="flex items-center gap-4">
							{formData.profileImage && (
								<Image
									src={formData.profileImage}
									alt="Profile"
									width={64}
									height={64}
									className="rounded-full object-cover border"
								/>
							)}
							<input
								type="file"
								id="profileImage"
								accept="image/*"
								className="hidden"
								onChange={handleImageUpload}
							/>
							<Button
								variant="outline"
								onClick={() =>
									document.getElementById("profileImage")?.click()
								}>
								Upload Image
							</Button>
						</div>
					</div>

					{error && <p className="text-red-500 text-sm">{error}</p>}

					<div className="flex gap-4 pt-4">
						<Button variant="outline" className="flex-1" onClick={onClose}>
							Cancel
						</Button>
						<Button
							className="flex-1 bg-indigo-600 hover:bg-indigo-700"
							onClick={handleSave}
							disabled={loading}>
							{loading ? "Saving..." : "Save Changes"}
						</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
