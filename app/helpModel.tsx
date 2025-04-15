import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/utilitycomponents/dialog";
import { Button } from "@/components/ui/utilitycomponents/button";
import { Textarea } from "@/components/ui/utilitycomponents/textarea";
import { SetStateAction, useState } from "react";
import { createSupportTicket } from "../utils/api";
import { toast } from "react-toastify";

interface HelpModalProps {
	open: boolean;
	onClose: () => void;
	userId: string;
	companyId: string;
}

const HelpModal = ({ open, onClose, userId, companyId }: HelpModalProps) => {
	const [message, setMessage] = useState("");

	const handleSubmit = async () => {
		try {
			const ticket = await createSupportTicket(
				`Issue from Admin ${userId} who belongs to ${companyId}`,
				message,
				userId,
				companyId
			);
			toast.success(
				`🎉 Ticket submitted successfully! 📩 Ticket ID: ${ticket.id}, Company ID: ${ticket.companyId}`,
				{
					position: "top-right",
					style: {
						background: "#ffffff",
						color: "#000000",
					},
				}
			);
			setMessage(""); // Clear textarea
			onClose(); // Close modal
		} catch (error) {
			toast.error("❌ Failed to submit ticket.");
			console.error(error);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="max-w-md">
				<DialogHeader>
					<DialogTitle className="text-indigo-600">
						Raise a Support Ticket
					</DialogTitle>
				</DialogHeader>
				<Textarea
					placeholder="Describe your issue..."
					rows={6}
					value={message}
					onChange={(e) => setMessage(e.target.value)}
					className="w-full border border-gray-300 rounded-md p-2"
				/>
				<DialogFooter className="flex justify-end gap-2">
					<Button variant="ghost" onClick={onClose}>
						Cancel
					</Button>
					<Button className="bg-indigo-600" onClick={handleSubmit}>
						Submit
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default HelpModal;
