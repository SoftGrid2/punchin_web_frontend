"use client";

import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogTitle,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Input } from "../../../src/components/main/input";
import { X } from "lucide-react";
import { createNotification } from "../../../utils/api"; // Import the API function
import { toast } from "react-toastify";
import { useGlobalRefreshStore } from "utils/store/useGlobalRefreshStore";

export default function NotificationDialog({
	open,
	onClose,
	companyId, // ✅ Use companyId instead of userId
	initialData,
}: {
	open: boolean;
	onClose: () => void;
	companyId: string;
	initialData: {
		subjectTitle: string;
		SubjectBody: string;
	};
}) {
	const [formData, setFormData] = useState(initialData);
	const [loading, setLoading] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormData({ ...formData, [e.target.id]: e.target.value });
	};

	const triggerRefresh = useGlobalRefreshStore((s) => s.triggerRefresh);

	
	// ✅ Handle Notification Submit
	const handleSubmit = async () => {

		if (!companyId) {
			console.error("❌ Error: companyId is missing!");
			toast.error("❌ Company ID is missing!");
			return;
		}

		try {
			setLoading(true);
			await createNotification(
				companyId,
				formData.subjectTitle,
				formData.SubjectBody
			);
			toast.success("Notification Sent Successfully to Employees", {
				position: "top-right",
				style: {
					background: "#ffffff",
					color: "#000000",
				},
			});
			onClose();
		} catch (error) {
			console.error("❌ Error:", error);
			toast.error("❌ Failed to send notification.");
		} finally {
			setLoading(false);
		}
		triggerRefresh();
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="w-[400px] p-0 overflow-hidden">
				<div className="bg-white text-indigo-600 px-4 py-2 flex justify-between items-center relative">
					<DialogTitle className="text-lg">Configure Notification</DialogTitle>
					{/* <Button
						variant="outline"
						onClick={onClose}
						className="absolute top-2 right-2 text-indigo-600 hover:text-indigo-600"
						disabled={loading}>
						<X className="h-5 w-5" />
					</Button> */}
				</div>

				<div className="p-4">
					<div className="flex flex-col gap-3">
						<div className="space-y-1">
							<label htmlFor="subjectTitle" className="text-sm font-medium">
								Subject
							</label>
							<Input
								id="subjectTitle"
								value={formData.subjectTitle}
								onChange={handleChange}
							/>
						</div>
						<div className="space-y-1 text">
							<label htmlFor="subjectTitle" className="text-sm font-medium">
								Subject Body
							</label>
							<textarea
								id="SubjectBody"
								value={formData.SubjectBody}
								onChange={handleChange}
								className="h-24 w-full border border-gray-300 rounded-md p-2 text-sm"
							/>
						</div>
					</div>

					<div className="flex flex-col gap-3 pt-3">
						<Button
							className="text-white bg-indigo-600 hover:bg-indigo-800"
							onClick={handleSubmit}
							disabled={loading}>
							{loading ? "Sending..." : "Notify All"}
						</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
