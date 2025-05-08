"use client";

import { ChangeEvent, useState } from "react";
import { updateCompanyProfile } from "../../../utils/api"; // ✅ Import API function
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "./input";
import Image from "next/image";

export default function EditAdminDialog({
	open,
	onClose,
	initialData,
	companyId,
	adminId,
	token,
}: {
	open: boolean;
	onClose: () => void;
	initialData: {
		name: string;
		email: string;
		phoneNo: string;
		address: string;
		profileImage: string;
	};
	companyId: string;
	adminId: string;
	token: string;
}) {
	const [formData, setFormData] = useState(initialData);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.id]: e.target.value });
	};

	const handleSave = async () => {
		try {
			setLoading(true);
			setError(null);

			// ✅ Call the updateCompanyProfile API with the updated admin details
			await updateCompanyProfile(
				companyId,
				{
					admins: [
						{
							id: adminId,
							...formData, // ✅ Update only the admin details
						},
					],
				},
				token
			);

			alert("Admin updated successfully!");
			onClose(); // ✅ Close the dialog after updating
		} catch (err) {
			setError("Failed to update admin. Please try again.");
			console.error("Update Error:", err);
		} finally {
			setLoading(false);
		}
	};

	function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
		const file = event.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({
					...prev,
					profileImage: reader.result as string,
				}));
			};
			reader.readAsDataURL(file);
		}
	}

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
				<div className="bg-indigo-600 text-white p-4 flex justify-between items-center">
					<DialogTitle className="text-xl">Edit Admin Information</DialogTitle>
				</div>
				<div className="p-6 space-y-4">
					{["name", "email", "phoneNo", "address"].map((field) => (
						<div key={field} className="space-y-2">
							<label htmlFor={field} className="text-sm font-medium">
								{field}
							</label>
							<Input
								id={field}
								placeholder={field}
								value={formData[field as keyof typeof formData]}
								onChange={handleChange}
							/>
						</div>
					))}

					{/* Profile Image Upload */}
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

					{/* Error Message */}
					{error && <p className="text-red-500 text-sm">{error}</p>}

					{/* Buttons */}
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
