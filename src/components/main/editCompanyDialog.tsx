"use client";

import { useState, useEffect } from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "./input";
import { updateCompanyProfile } from "../../../utils/api";

// Helper function to retrieve a cookie value by name
const getCookie = (name: string): string | null => {
	const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
	return match ? decodeURIComponent(match[2]) : null;
};

// Type for the form data
type FormData = {
	name: string;
	address: string;
	url: string;
	branch: string;
	phone: string;
	email: string;
};

interface EditCompanyDialogProps {
	open: boolean;
	onClose: () => void;
	initialData: FormData;
	onUpdated?: (data: FormData) => void;
}

export default function EditCompanyDialog({
	open,
	onClose,
	initialData,
	onUpdated,
}: EditCompanyDialogProps) {
	const [formData, setFormData] = useState<FormData>({
		name: "",
		address: "",
		url: "",
		phone: "",
		branch: "",
		email: "",
	});
	const [submitError, setSubmitError] = useState("");

	const [loading, setLoading] = useState(false);
	const [companyId, setCompanyId] = useState<string | null>(null);
	const [token, setToken] = useState<string | null>(null);

	// Fetch user data and token from cookies
	useEffect(() => {
		const userCookieRaw = getCookie("user");
		const tokenCookie = getCookie("token");

		if (userCookieRaw) {
			try {
				const user = JSON.parse(userCookieRaw);
				if (user.companyId) setCompanyId(user.companyId);
			} catch (error) {
				console.error("Error parsing user cookie:", error);
			}
		}

		if (tokenCookie) setToken(tokenCookie);
	}, []);

	// Update form data when dialog is opened or initialData changes
	useEffect(() => {
		if (open && initialData) {
			setFormData(initialData);
		}
	}, [open, initialData]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormData({ ...formData, [e.target.id]: e.target.value });
	};

	const handleSubmit = async () => {
		if (!companyId || !token) return;
		setLoading(true);
		setSubmitError(""); // Clear previous error on submit

		try {
			const formDataToSend = new FormData();
			Object.entries(formData).forEach(([key, value]) => {
				formDataToSend.append(key, value);
			});
			await updateCompanyProfile(companyId, formDataToSend, token);
		} catch (error) {
			console.error("❌ Error updating company:", error);
			setSubmitError("Failed to update company details. Please try again.");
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
					{[
						{ label: "Company Name", id: "name", placeholder: "Company Name" },
						{
							label: "Company Address",
							id: "address",
							placeholder: "Company Address",
						},
						{ label: "Company URL", id: "url", placeholder: "Company URL" },
						{ label: "Phone", id: "phone", placeholder: "Company Phone" },
						{
							label: "Company Branch",
							id: "branch",
							placeholder: "Company Branch",
						},
						{ label: "Email", id: "email", placeholder: "Company Email" },
					].map(({ label, id, placeholder }) => (
						<div key={id} className="space-y-2">
							<label htmlFor={id} className="text-sm font-medium">
								{label}
							</label>
							<Input
								id={id}
								placeholder={placeholder}
								value={formData[id as keyof FormData]}
								onChange={handleChange}
							/>
						</div>
					))}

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
