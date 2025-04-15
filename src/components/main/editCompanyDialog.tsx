"use client";

import { useState, useEffect } from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "./input";
import { useSearchParams } from "next/navigation";
import { getCompanyProfile, updateCompanyProfile } from "../../../utils/api"; // Correct API function

export default function EditCompanyDialog({
	open,
	onClose,
	initialData,
}: {
	open: boolean;
	onClose: () => void;
	initialData: {
		name: string;
		address: string;
		url: string;
		branch: string;
		phone: string;
		email: string;
	};
}) {
	const searchParams = useSearchParams();
	const companyId = searchParams.get("companyId");

	const [formData, setFormData] = useState({
		name: "",
		address: "",
		url: "",
		phone: "",
		branch: "",
		email: "",
	});

	const [loading, setLoading] = useState(false);
	const [token, setToken] = useState<string | null>(null);

	// Fetch token from localStorage
	useEffect(() => {
		const storedToken = localStorage.getItem("token");
		if (storedToken) setToken(storedToken);
	}, []);

	// Fetch company details
	useEffect(() => {
		const getCompanyDetails = async () => {
			if (!companyId || !token) return;

			try {
				const data = await getCompanyProfile(companyId); // ✅ Correct function for fetching
				setFormData({
					name: data.companyName || "",
					address: data.branch || "", // ✅ "branch" is used as address
					url: data.website || "",
					phone: data.phone || "",
					branch: data.branch || "",
					email: data.email || "",
				});
			} catch (error) {
				console.error("❌ Error fetching company data:", error);
			}
		};

		getCompanyDetails();
	}, [companyId, token]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.id]: e.target.value });
	};

	const handleSubmit = async () => {
		if (!companyId || !token) return;
		setLoading(true);

		try {
			await updateCompanyProfile(
				companyId,
				{
					companyName: formData.name,
					phone: formData.phone,
					website: formData.url,
					branch: formData.branch,
					email: formData.email,
				},
				token
			);

			alert("✅ Company details updated successfully!");
			onClose();
		} catch (error) {
			console.error("❌ Error updating company:", error);
			alert("❌ Failed to update company details.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
				<div className="bg-indigo-600 text-white p-4 flex justify-between items-center">
					<DialogTitle className="text-xl">
						Edit Company Information
					</DialogTitle>
				</div>
				<div className="p-6 space-y-4">
					<div className="space-y-2">
						<label htmlFor="name" className="text-sm font-medium">
							Company Name
						</label>
						<Input
							id="name"
							placeholder="Company Name"
							value={formData.name}
							onChange={handleChange}
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="address" className="text-sm font-medium">
							Company Address
						</label>
						<Input
							id="address"
							placeholder="Company Address"
							value={formData.address}
							onChange={handleChange}
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="url" className="text-sm font-medium">
							Company URL
						</label>
						<Input
							id="url"
							placeholder="Company URL"
							value={formData.url}
							onChange={handleChange}
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="phone" className="text-sm font-medium">
							Phone
						</label>
						<Input
							id="phone"
							placeholder="Company Phone"
							value={formData.phone}
							onChange={handleChange}
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="branch" className="text-sm font-medium">
							Company Branch
						</label>
						<Input
							id="branch"
							placeholder="Company Branch"
							value={formData.branch}
							onChange={handleChange}
						/>
					</div>

					<div className="space-y-2">
						<label htmlFor="email" className="text-sm font-medium">
							Email
						</label>
						<Input
							id="email"
							placeholder="Company Email"
							value={formData.email}
							onChange={handleChange}
						/>
					</div>

					<div className="flex gap-4 pt-4">
						<Button variant="outline" className="flex-1" onClick={onClose}>
							Cancel
						</Button>
						<Button
							className="flex-1 bg-indigo-600 hover:bg-indigo-700"
							onClick={handleSubmit}
							disabled={loading}>
							{loading ? "Updating..." : "Save Changes"}
						</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
